'use server'

import { redirect } from "next/navigation"

export async function updateBlog(formData) {
  const id = formData.get('id');
  const data = {
    title: formData.get('title'),
    subtitle: formData.get('subtitle'),
    content: formData.get('content'),
    imageUrl: formData.get('imageUrl'),
    category: formData.get('category'),
  }

  const response = await fetch(`http://localhost:3000/api/blog/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if(response.ok){
    redirect(`/blog/${id}`)
  } else {
    console.error('Failed to update post')
  }
}