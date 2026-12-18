// The portable copy stores media inline. Decode large files once when opened.
// Never put the 33 MB prototype document in the frame's URL.
export function embeddedFile(path) {
  const data=window.__txdMedia?.[path]
  if (!data) return null
  const input=data.slice(data.indexOf(',')+1)
  if(Uint8Array.fromBase64) return Uint8Array.fromBase64(input)
  const bytes=atob(input)
  const out=new Uint8Array(bytes.length)
  for(let i=0;i<bytes.length;i++)out[i]=bytes.charCodeAt(i)
  return out
}
