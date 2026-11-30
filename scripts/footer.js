// Script para injetar o rodapé único em todas as páginas do site ogabspaiva.com.br.
// Substitui o rodapé antigo de cada página pelo bloco do partial, uma única vez,
// entre <!-- footer:start --> e <!-- footer:end -->. Idempotente: rodar duas vezes
// não duplica marcadores nem altera o conteúdo.
// Execução: node scripts/footer.js   (ou node scripts/footer.js --check para validar)

import fs from 'node:fs';
import path from 'node:path';

const HOME = process.cwd();
const MARKER_START = '<!-- footer:start -->';
const MARKER_END = '<!-- footer:end -->';

const PARTIALS = {
  pt: fs.readFileSync(path.join(HOME, 'partials', 'footer.html'), 'utf-8').trimEnd(),
  en: fs.readFileSync(path.join(HOME, 'partials', 'footer.en.html'), 'utf-8').trimEnd()
};

const TARGET_FILES = [
  'index.html',
  'miniapps/index.html',
  'miniapps/arvore-de-arquivos/index.html',
  'miniapps/cnpj/index.html',
  'artigos/index.html',
  'artigos/como-organizo-minha-vida-digital/index.html',
  'privacidade/index.html',
  'privacy/index.html'
];

function fileExists(filePath) {
  try {
    fs.accessSync(filePath);
    return true;
  } catch (e) {
    return false;
  }
}

function langOf(content) {
  const m = content.match(/<html[^>]*lang="([^"]+)"/i);
  return m && m[1].toLowerCase().startsWith('en') ? 'en' : 'pt';
}

function blockFor(content) {
  return `${MARKER_START}\n${PARTIALS[langOf(content)]}\n${MARKER_END}`;
}

function extractBlock(content) {
  const startIdx = content.indexOf(MARKER_START);
  const endIdx = content.indexOf(MARKER_END);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return null;
  return content.slice(startIdx, endIdx + MARKER_END.length);
}

function countOccurrences(content, marker) {
  return content.split(marker).length - 1;
}

// Verifica se o bloco entre marcadores é exatamente o gerado pelo partial do idioma.
function checkFiles(files) {
  let allOk = true;
  for (const file of files) {
    const fullPath = path.join(HOME, file);
    if (!fileExists(fullPath)) {
      console.error(`Arquivo não encontrado: ${fullPath}`);
      allOk = false;
      continue;
    }
    const content = fs.readFileSync(fullPath, 'utf-8');
    const startCount = countOccurrences(content, MARKER_START);
    const endCount = countOccurrences(content, MARKER_END);
    if (startCount !== 1 || endCount !== 1) {
      console.error(`Marcadores duplicados ou ausentes em: ${file} (start=${startCount}, end=${endCount})`);
      allOk = false;
      continue;
    }
    const block = extractBlock(content);
    if (block !== blockFor(content)) {
      console.error(`Bloco do rodapé divergente em: ${file}`);
      allOk = false;
      continue;
    }
    const hrefCount = (block.match(/href=/g) || []).length;
    if (hrefCount !== 8) {
      console.error(`Esperados 8 links em ${file}, encontrados ${hrefCount}`);
      allOk = false;
      continue;
    }
    console.log(`OK: ${file} — bloco confere com o partial (${langOf(content)}, 8 links)`);
  }
  return allOk;
}

// Remove blocos de rodapé (marcadores) e o <footer> antigo sem alterar o restante.
function removeOldFooters(content) {
  let result = content;
  while (true) {
    const startIdx = result.indexOf(MARKER_START);
    const endIdx = result.indexOf(MARKER_END);
    if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) break;
    result = result.slice(0, startIdx) + result.slice(endIdx + MARKER_END.length);
  }
  result = result.split(MARKER_START).join('').split(MARKER_END).join('');
  const footerRegex = /^[ \t]*<footer\b[^>]*>[\s\S]*?<\/footer>\n/gm;
  result = result.replace(footerRegex, '');
  while (result.includes('\n\n\n')) result = result.replace(/\n\n\n/g, '\n\n');
  return result;
}

function injectFooter(filePath) {
  const fullPath = path.join(HOME, filePath);
  if (!fileExists(fullPath)) {
    console.error(`Arquivo não encontrado: ${fullPath}`);
    return false;
  }
  const content = fs.readFileSync(fullPath, 'utf-8');

  if (countOccurrences(content, MARKER_START) === 1 &&
      countOccurrences(content, MARKER_END) === 1 &&
      extractBlock(content) === blockFor(content)) {
    console.log(`Inalterado: ${filePath}`);
    return true;
  }

  const cleaned = removeOldFooters(content);
  const closeMainIdx = cleaned.lastIndexOf('</main>');
  if (closeMainIdx === -1) {
    console.error(`Não encontrei </main> em: ${filePath}`);
    return false;
  }
  const lineStart = cleaned.lastIndexOf('\n', closeMainIdx - 1) + 1;
  const indent = cleaned.slice(lineStart, closeMainIdx);
  const block = blockFor(cleaned);

  const newContent =
    cleaned.slice(0, lineStart) +
    indent + block + '\n' +
    cleaned.slice(lineStart);

  fs.writeFileSync(fullPath, newContent, 'utf-8');
  console.log(`Atualizado: ${filePath} (${langOf(cleaned)})`);
  return true;
}

if (process.argv.includes('--check')) {
  console.log('=== Verificação do rodapé ===');
  const ok = checkFiles(TARGET_FILES);
  process.exit(ok ? 0 : 1);
} else {
  console.log('=== Injetando rodapé em todas as páginas ===');
  let ok = true;
  for (const file of TARGET_FILES) {
    if (!injectFooter(file)) ok = false;
  }
  console.log('Pronto. Execute `node scripts/footer.js --check` para validar.');
  process.exit(ok ? 0 : 1);
}
