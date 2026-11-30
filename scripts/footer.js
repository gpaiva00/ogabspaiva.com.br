// Script para injetar o rodapé único em todas as páginas do site ogabspaiva.com.br.
// Ele busca marcadores <!-- footer:start --> e <!-- footer:end --> no body e
// substitui o conteúdo entre eles pelo rodapé parcial (partials/footer.html).
// Execução: node scripts/footer.js   (ou node scripts/footer.js --check para validar)

// Usa o diretório de trabalho corrente como base
const HOME = process.cwd();
import fs from 'node:fs';
import path from 'node:path';
const PARTIAL_PATH = path.join(HOME, 'partials', 'footer.html');
const MARKER_START = '<!-- footer:start -->';
const MARKER_END = '<!-- footer:end -->';

// Carrega o conteúdo do partial
let partialContent;
try {
  partialContent = fs.readFileSync(PARTIAL_PATH, 'utf-8');
} catch (e) {
  console.error(`Erro ao ler partial: ${PARTIAL_PATH}`);
  process.exit(1);
}

// Verifica se um arquivo existe
function fileExists(filePath) {
  try {
    fs.accessSync(filePath);
    return true;
  } catch (e) {
    return false;
  }
}

// Conta links de navegação no rodapé contando href=
function countNavLinks(content) {
  // Extrair bloco entre marcadores
  const startIdx = content.indexOf(MARKER_START) + MARKER_START.length;
  const endIdx = content.indexOf(MARKER_END);
  const block = content.slice(startIdx, endIdx);
  
  // Contar ocorrências de href=" no bloco (cada link tem um href)
  const hrefCount = (block.match(/href=/g) || []).length;
  return hrefCount;
}

// Verifica o link do GitHub especificamente
function checkGitHubLink(content) {
  // Procurar por href="https://github.com/gpaiva00" no bloco do rodapé
  const githubRegex = /href="https:\/\/github\.com\/gpaiva00"/;
  return githubRegex.test(content);
}

// Verifica se todos os arquivos HTML têm os marcadores e conteúdo consistente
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
    const hasStart = content.indexOf(MARKER_START) !== -1;
    const hasEnd = content.indexOf(MARKER_END) !== -1;
    if (!hasStart || !hasEnd) {
      console.error(`Marcadores ausentes em: ${file}`);
      allOk = false;
      continue;
    }
    
    // Contar links no rodapé
    const linkCount = countNavLinks(content);
    
    // Esperado: 8 links de navegação
    if (linkCount !== 8) {
      console.error(`Conteúdo do rodapé divergente em: ${file} - Expected 8 links, found ${linkCount}`);
      allOk = false;
    } else {
      // Verificar link do GitHub
      if (!checkGitHubLink(content)) {
        console.error(`Link do GitHub divergente em: ${file}`);
        allOk = false;
      }
    }
    
    if (allOk) {
      console.log(`OK: ${file} — marcadores presentes e 8 links de navegação encontrados`);
    }
  }
  return allOk;
}

// injeta o rodapé em um arquivo HTML
function injectFooter(filePath) {
  const fullPath = path.join(HOME, filePath);
  if (!fileExists(fullPath)) {
    console.error(`Arquivo não encontrado: ${fullPath}`);
    return false;
  }
  let content = fs.readFileSync(fullPath, 'utf-8');

  const bodyOpen = content.indexOf('<body');
  if (bodyOpen === -1) {
    console.error(`Não encontrei <body> em: ${filePath}`);
    return false;
  }

  // Procura pelos marcadores
  const startMarkerIdx = content.indexOf(MARKER_START);
  const endMarkerIdx = content.indexOf(MARKER_END);

  if (startMarkerIdx === -1 || endMarkerIdx === -1) {
    // Se não tem marcadores, insere no final do body, antes de </body>
    const insertPos = content.lastIndexOf('</body>');
    if (insertPos === -1) {
      console.error(`Não encontrei </body> em: ${filePath}`);
      return false;
    }
    const newContent = content.slice(0, insertPos) + MARKER_START + '\n' + partialContent + '\n' + MARKER_END + content.slice(insertPos);
    fs.writeFileSync(fullPath, newContent, 'utf-8');
    console.log(`Injetado em: ${filePath} (sem marcadores pré-existentes)`);
    return true;
  }

  // Substitui o conteúdo entre os marcadores
  const before = content.substring(0, startMarkerIdx);
  const after = content.substring(endMarkerIdx + MARKER_END.length);
  const newContent = before + MARKER_START + '\n' + partialContent + '\n' + MARKER_END + after;
  fs.writeFileSync(fullPath, newContent, 'utf-8');
  console.log(`Atualizado: ${filePath}`);
  return true;
}

// Arquivos-alvo (relative to repo root)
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

if (process.argv.includes('--check')) {
  console.log('=== Verificação de marcadores ===');
  const ok = checkFiles(TARGET_FILES);
  process.exit(ok ? 0 : 1);
} else {
  console.log('=== Injetando rodapé em todas as páginas ===');
  for (const file of TARGET_FILES) {
    injectFooter(file);
  }
  console.log('Pronto. Execute `node scripts/footer.js --check` para validar.');
}
