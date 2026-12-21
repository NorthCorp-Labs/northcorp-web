/** Shape of public/jobs.json. */
export interface JobField {
  name: string
  label: string
  type: 'text' | 'email' | 'url' | 'tel' | 'textarea' | 'select'
  required?: boolean
  placeholder?: string
  options?: string[]
  autocomplete?: string
}

export interface Opening {
  id: string
  title: string
  department: string
  /** One of the focus areas for the department in content/copy.ts; omit for departments without areas. */
  area?: string
  location?: string
  type?: string
  summary?: string
  requirements?: string[]
  /** Application fields; falls back to defaultFields. */
  fields?: JobField[]
}

export interface JobsFile {
  defaultFields: JobField[]
  openings: Opening[]
}
