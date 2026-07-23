'use server'

import { promises as fs } from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'portfolio.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function getPortfolioData() {
  await ensureDirs();
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, this function shouldn't fail since we already created it.
    // However, as a fallback, return a structure matching our expected interface.
    return {
      name: "Mushfiqur Rahman",
      title: "Full-Stack Software Engineer",
      bio: "I craft premium, high-performance web applications using modern technologies.",
      profileImage: "/uploads/profile.png",
      resumeUrl: "/uploads/resume.pdf",
      socialLinks: { github: "", linkedin: "", email: "", twitter: "" },
      skills: [],
      projects: [],
      experiences: []
    };
  }
}

export async function updatePortfolioData(data: any) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Customization is disabled in production.');
  }
  await ensureDirs();
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  revalidatePath('/');
  return { success: true };
}

export async function uploadFileAction(formData: FormData, fieldName: 'profileImage' | 'resume' | 'projectImage') {
  if (process.env.NODE_ENV === 'production') {
    return { success: false, error: 'Customization is disabled in production.' };
  }
  await ensureDirs();
  const file = formData.get('file') as File;
  if (!file) {
    return { success: false, error: 'No file uploaded' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let fileName = '';
    if (fieldName === 'profileImage') {
      fileName = 'profile.png';
    } else if (fieldName === 'resume') {
      fileName = 'resume.pdf';
    } else if (fieldName === 'projectImage') {
      const ext = file.name.split('.').pop() || 'png';
      fileName = `project_${Date.now()}.${ext}`;
    } else {
      fileName = file.name;
    }

    const filePath = path.join(UPLOADS_DIR, fileName);
    await fs.writeFile(filePath, buffer);
    const publicPath = `/uploads/${fileName}`;

    // If profileImage or resume, update portfolio.json automatically
    if (fieldName === 'profileImage' || fieldName === 'resume') {
      const currentData = await getPortfolioData();
      if (fieldName === 'profileImage') {
        currentData.profileImage = publicPath;
      } else {
        currentData.resumeUrl = publicPath;
      }
      await fs.writeFile(DATA_FILE, JSON.stringify(currentData, null, 2), 'utf-8');
    }

    revalidatePath('/');
    return { success: true, url: publicPath };
  } catch (error: any) {
    console.error('File upload error:', error);
    return { success: false, error: error.message || 'Failed to save file' };
  }
}
