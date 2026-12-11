import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { slugifyVietnamese } from "@/lib/wiki-linker";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    // 1. Phê duyệt & Xuất bản bài viết nháp từ AI Studio
    if (action === "approve") {
      const { articleId } = body;
      const updated = await prisma.article.update({
        where: { id: articleId },
        data: {
          status: "PUBLISHED",
          publishedAt: new Date(),
        },
      });
      return NextResponse.json({ success: true, article: updated });
    }

    // 2. Chạy bộ bóc tách sử liệu có cấu trúc (AI Structured Extraction Pipeline)
    if (action === "ai_extract") {
      const { rawText, sourceCitation, entityType = "EVENT", eraId } = body;
      if (!rawText || !eraId) {
        return NextResponse.json(
          { error: "Vui lòng nhập văn bản tư liệu gốc và chọn thời kỳ." },
          { status: 400 }
        );
      }

      // Trích xuất tiêu đề thông minh từ câu đầu tiên & nhận diện từ khóa Wiki hiện có
      const cleanFirstSentence = rawText.split(/[.!?\n]/)[0].trim().slice(0, 72);
      const suggestedTitle =
        cleanFirstSentence.length > 10
          ? `Khảo cứu: ${cleanFirstSentence}`
          : "Mục từ Sử liệu AI Tổng hợp";
      const baseSlug = `${slugifyVietnamese(suggestedTitle)}-${Date.now().toString().slice(-4)}`;

      const existingArticles = await prisma.article.findMany({
        where: { status: "PUBLISHED" },
        select: { title: true },
      });

      const detectedLinks: string[] = [];
      let enrichedMd = rawText.trim();
      for (const ex of existingArticles) {
        const cleanName = ex.title.replace(/\s*\([^)]*\)\s*/g, "").trim();
        if (cleanName.length >= 4 && enrichedMd.includes(cleanName)) {
          detectedLinks.push(cleanName);
          enrichedMd = enrichedMd.replace(cleanName, `[[${cleanName}]]`);
        }
      }

      const yearMatch = rawText.match(/\b(1\d{3}|20\d{2}|\d{3})\b/);
      const parsedYear = yearMatch ? parseInt(yearMatch[1], 10) : null;

      const infobox =
        entityType === "PERSON"
          ? {
              ten_that: suggestedTitle.replace("Khảo cứu: ", ""),
              thoi_gian: parsedYear ? `Khoảng năm ${parsedYear}` : "Đang đối chiếu",
              chuc_vu: "Nhân vật lịch sử (Bản nháp AI)",
            }
          : {
              thoi_gian: parsedYear ? `Năm ${parsedYear}` : "Theo tư liệu gốc",
              dia_diem: "Đại Việt",
              ket_qua: "Đã trích xuất tự động từ sử liệu gốc, chờ Admin kiểm chứng",
            };

      const job = await prisma.aiIngestionJob.create({
        data: {
          jobTitle: suggestedTitle,
          rawInputText: rawText,
          sourceCitation: sourceCitation || "Tư liệu sử học Admin nạp",
          targetEntityType: entityType,
          extractedJson: JSON.stringify({
            suggestedTitle,
            detectedLinks,
            infobox,
          }),
          status: "COMPLETED",
        },
      });

      const draftArticle = await prisma.article.create({
        data: {
          slug: baseSlug,
          entityType,
          eraId,
          title: suggestedTitle,
          subtitle: "Bản nháp do AI Ingestion Studio bóc tách • Chờ kiểm duyệt",
          summary: rawText.trim().slice(0, 200) + (rawText.length > 200 ? "..." : ""),
          contentMd: `## 1. Nội dung tổng hợp từ tư liệu gốc\n${enrichedMd}\n\n## 2. Ghi chú đối chiếu\nBản nháp được bóc tách tự động kèm ${detectedLinks.length} liên kết Wiki nội bộ.`,
          infoboxJson: JSON.stringify(infobox),
          sourcesJson: JSON.stringify([sourceCitation || "Tư liệu sử học nội bộ"]),
          startYear: parsedYear,
          displayDate: parsedYear ? `Năm ${parsedYear}` : "Chờ cập nhật",
          thumbnailUrl: "/images/background1.jpg",
          status: "PENDING_REVIEW",
          aiJobId: job.id,
        },
        include: { era: true },
      });

      return NextResponse.json({
        success: true,
        draftArticle,
        detectedLinks,
      });
    }

    return NextResponse.json({ error: "Action không hợp lệ" }, { status: 400 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Lỗi xử lý máy chủ" }, { status: 500 });
  }
}
