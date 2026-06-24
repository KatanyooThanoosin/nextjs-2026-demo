import Blog from "@/models/blog";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET(request, { params }){
  try {
    const { id } = await params;
    await connectToDatabase();
    
    const post = await Blog.findById(id);
    if (!post) return NextResponse.json({ error: "Blog not found" }, { status: 404 });

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    await connectToDatabase();

    const updatedPost = await Blog.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true
    });

    if (!updatedPost) return NextResponse.json({ error: "Blog not found" }, { status: 404 });

    return NextResponse.json(updatedPost);
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await connectToDatabase();

    const deletedPost = await Blog.findByIdAndDelete(id);
    if (!deletedPost) return NextResponse.json({ error: "Blog not found" }, { status: 404 });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}