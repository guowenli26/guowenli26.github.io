import { readdir, mkdir } from 'node:fs/promises'
import sharp from 'sharp'

for (const folder of ['publications','projects']) {
  const input = 'src/assets/'+folder
  const output = 'src/thumbs/'+folder
  await mkdir(output,{recursive:true})
  for (const file of await readdir(input)) {
    if (!file.endsWith('.png')) continue
    await sharp(input+'/'+file).resize({width:720, height:520, fit:'inside', withoutEnlargement:true})
      .webp({quality:88}).toFile(output+'/'+file.replace('.png','.webp'))
  }
}
