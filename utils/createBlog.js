'use server'

import { redirect } from "next/navigation"

export async function createBlog(formData) {
  const data = {
    title: formData.get('title'),
    subtitle: formData.get('subtitle'),
    content: formData.get('content'),
    imageUrl: formData.get('imageUrl'),
    category: formData.get('category'),
  }

  const response = await fetch('http://localhost:3000/api/blog', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if(response.ok){
    redirect('/')
  } else {
    console.error('Failed to create post')
  }
}