import { createClient } from '@sanity/client'

const projectId = 'ir2ef7x4'
const dataset = 'production'
const apiVersion = '2026-04-20' // use current date or a fixed API version
const token = 'skWj108UQFZBm6o3cutm6v5uLOiHugVzp9WRy9cCNi4SYdLjdIx0kCFUAYcPY3NvBmhLlDN1asiKXkNrxswqtDnQ7oYZaZ7lHe5u4cxoyLibyM0TZN7i8ZUFqV6TJ7tkbt8Ug9ulUl58hZxVqgOMpKb2otdlB8gMegaBM5xvJw8d2E3J2GCr'

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
  ignoreBrowserTokenWarning: true,
})

export default sanityClient
