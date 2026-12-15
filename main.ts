const { mkdir, writeFile, readFile } = require('node:fs/promises');
const { join } = require('node:path');

const note = 'I love you. Your keys are by the door, exactly where you said they weren\'t.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

(async () => {
  if (note.length < 1 || note.length > 140 || note.trim().length === 0 || note.includes('\n')) {
    throw new Error('Note must be one nonblank line of 1 to 140 characters.');
  }
  await mkdir(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  const bytes = Buffer.from(note, 'utf8');
  if (bytes.byteLength !== note.length) {
    throw new Error('The note must be plain ASCII.');
  }
  await writeFile(outputPath, bytes);
  const written = await readFile(outputPath);
  if (written.length < 1 || written.length > 140 || !written.equals(bytes)) {
    throw new Error('Output verification failed.');
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
