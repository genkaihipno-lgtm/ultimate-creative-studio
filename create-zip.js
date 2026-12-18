import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import archiver from 'archiver';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('📦 Criando ZIP do Ultimate Creative Studio...\n');

const output = fs.createWriteStream(path.join(__dirname, 'ultimate-creative-studio.zip'));
const archive = archiver('zip', {
  zlib: { level: 9 } // Compressão máxima
});

output.on('close', () => {
  const sizeMB = (archive.pointer() / 1024 / 1024).toFixed(2);
  console.log('\n✅ SUCESSO!');
  console.log(`📦 Arquivo criado: ultimate-creative-studio.zip`);
  console.log(`📊 Tamanho: ${sizeMB} MB`);
  console.log('\n📋 Próximos passos:');
  console.log('1. Acesse https://github.com/new');
  console.log('2. Crie o repositório "ultimate-creative-studio"');
  console.log('3. Clique em "uploading an existing file"');
  console.log('4. Arraste o arquivo ultimate-creative-studio.zip');
  console.log('5. Clique em "Commit changes"');
  console.log('\n🎉 O GitHub vai extrair o ZIP automaticamente!');
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Pastas e arquivos para incluir
const includeDirs = ['src', 'public'];
const includeFiles = [
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'tsconfig.app.json',
  'tsconfig.node.json',
  'vite.config.js',
  'eslint.config.js',
  'postcss.config.js',
  'README.md',
  'LIBRARIES.md',
  'CONTRIBUTING.md',
  'GITHUB_SETUP.md',
  'LICENSE',
  '.gitignore',
  'index.html'
];

// Adicionar pastas
includeDirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (fs.existsSync(dirPath)) {
    console.log(`📁 Adicionando pasta: ${dir}/`);
    archive.directory(dir, dir);
  }
});

// Adicionar arquivos individuais
includeFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`📄 Adicionando arquivo: ${file}`);
    archive.file(file, { name: file });
  }
});

console.log('\n⏳ Compactando arquivos...');
archive.finalize();
