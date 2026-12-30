import { supabase } from './supabase'

export async function uploadStudyMaterial(file, filePath) {
  const { data, error } = await supabase.storage
    .from('study-materials')
    .upload(filePath, file)

  if (error) {
    throw error
  }

  return data
}