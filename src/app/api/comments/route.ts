import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode = "comment", articleId, authorName, content, quotedText } = body;

    if (!articleId || !authorName?.trim() || !content?.trim()) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ tên hiển thị và nội dung." },
        { status: 400 }
      );
    }

    if (mode === "contribution") {
      const contribution = await prisma.contribution.create({
        data: {
          articleId,
          contributorName: authorName.trim(),
          quotedText: quotedText?.trim() || null,
          suggestionNote: content.trim(),
          status: "OPEN",
        },
      });
      return NextResponse.json({ success: true, contribution });
    }

    const comment = await prisma.comment.create({
      data: {
        articleId,
        authorName: authorName.trim(),
        content: content.trim(),
        status: "VISIBLE",
      },
    });

    return NextResponse.json({ success: true, comment });
  } catch {
    return NextResponse.json(
      { error: "Không thể lưu phản hồi lúc này." },
      { status: 500 }
    );
  }
}
