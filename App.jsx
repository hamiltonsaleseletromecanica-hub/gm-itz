import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen, CheckCircle2, Clock, Flame, Trophy, AlertCircle, RotateCcw,
  Search, Play, Pause, Square, Volume2, ChevronRight, ChevronLeft,
  Moon, Sun, BarChart3, Calendar, Settings, RefreshCw, Shield,
  Target, TrendingUp, Download, Trash2, Eye, EyeOff, ArrowLeft, Layers,
  ListChecks, Key, Gamepad2
} from 'lucide-react';

// ============================================================================
// 1. CONTEÚDO OBRIGATÓRIO: EXATAMENTE 75 ASSUNTOS DO EDITAL (FSADU)
// ============================================================================
const EDITAL_ASSUNTOS = [
  // 1. Língua Portuguesa (13)
  { id: '1.1', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.1 Compreensão e interpretação de textos' },
  { id: '1.2', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.2 Textualidade: coesão e coerência' },
  { id: '1.3', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.3 Tipologia textual' },
  { id: '1.4', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.4 Variação Linguística' },
  { id: '1.5', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.5 Classes de palavras: substantivo e adjetivo: flexão e emprego' },
  { id: '1.6', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.6 Pronome: classificação e emprego' },
  { id: '1.7', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.7 Verbo: classificação, conjugação, predicação e emprego' },
  { id: '1.8', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.8 Sintaxe do período simples' },
  { id: '1.9', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.9 Sintaxe das relações: concordância nominal e verbal' },
  { id: '1.10', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.10 Regência nominal e verbal' },
  { id: '1.11', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.11 A semântica da frase: denotação, conotação, homonímia, paronímia e ambiguidade' },
  { id: '1.12', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.12 A pontuação e o sentido do texto' },
  { id: '1.13', disciplinaId: '1', disciplina: 'Língua Portuguesa', parte: 'PARTE GERAL', titulo: '1.13 Ortografia' },

  // 2. Raciocínio Lógico (17)
  { id: '2.1', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.1 Raciocínio dedutivo a partir da Lógica Aristotélica Clássica: Proposições e conectivos lógicos' },
  { id: '2.2', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.2 Raciocínio dedutivo a partir da Lógica Aristotélica Clássica: Quantificadores' },
  { id: '2.3', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.3 Raciocínio dedutivo a partir da Lógica Aristotélica Clássica: Regras de dedução' },
  { id: '2.4', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.4 Raciocínio dedutivo a partir da Lógica Aristotélica Clássica: Falácias' },
  { id: '2.5', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.5 Análise combinatória e probabilidades: Técnicas de contagem' },
  { id: '2.6', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.6 Análise combinatória e probabilidades: Princípio multiplicativo' },
  { id: '2.7', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.7 Análise combinatória e probabilidades: Permutações' },
  { id: '2.8', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.8 Análise combinatória e probabilidades: Arranjos e combinações' },
  { id: '2.9', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.9 Análise combinatória e probabilidades: Probabilidades em espaços amostrais finitos' },
  { id: '2.10', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.10 Aritmética: Problemas envolvendo operações elementares' },
  { id: '2.11', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.11 Aritmética: Razões e proporções' },
  { id: '2.12', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.12 Aritmética: Regra de três simples e composta' },
  { id: '2.13', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.13 Teoria dos conjuntos: Reuniões' },
  { id: '2.14', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.14 Teoria dos conjuntos: Interseções' },
  { id: '2.15', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.15 Teoria dos conjuntos: Complementos' },
  { id: '2.16', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.16 Teoria dos conjuntos: Cardinalidade' },
  { id: '2.17', disciplinaId: '2', disciplina: 'Raciocínio Lógico', parte: 'PARTE GERAL', titulo: '2.17 Geometria: Problemas básicos envolvendo os conceitos de perímetro, área e volume' },

  // 3. Noções de Informática (12)
  { id: '3.1', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.1 O computador: conceitos básicos, utilização, tipos, componentes físicos (hardware), periféricos e conexões' },
  { id: '3.2', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.2 Redes cabeadas e wireless' },
  { id: '3.3', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.3 Dispositivos de computação móvel' },
  { id: '3.4', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.4 Organização dos dados e informação, ferramentas, aplicativos, processamento de dados, armazenamento, banco de dados e representação numérica' },
  { id: '3.5', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.5 Sistemas Operacionais: noções básicas, utilização e interfaces, gerenciamento e ferramentas de sistema (Linux e Windows)' },
  { id: '3.6', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.6 Software: conceitos, tipos, aplicativos e linguagens de programação' },
  { id: '3.7', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.7 Suítes de aplicativos para escritório (Microsoft Office e LibreOffice)' },
  { id: '3.8', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.8 Sistemas de Informação, ERP, sistemas gráficos, mapas e novas interfaces de realidade virtual e aumentada' },
  { id: '3.9', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.9 Redes de computadores e Internet: conceitos básicos, serviços, protocolos, aplicativos, navegadores, mecanismos de buscas, acesso e compartilhamento de dados e recursos, intranet e extranet, ferramentas de comunicação, redes sociais, cloud computing' },
  { id: '3.10', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.10 Virtualização, backup e segurança: políticas, técnicas e ferramentas' },
  { id: '3.11', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.11 Malwares: tipos, segurança e prevenções' },
  { id: '3.12', disciplinaId: '3', disciplina: 'Noções de Informática', parte: 'PARTE GERAL', titulo: '3.12 Invasão e outras ameaças' },

  // 4. Guarda Municipal (33)
  { id: '4.1', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.1 Artigos 5º, 37 e 144 da Constituição Federal de 1988' },
  { id: '4.2', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.2 Noções de hierarquia e disciplina' },
  { id: '4.3', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.3 Noções de Direito Penal - Código Penal (Decreto-lei nº 2.848/1940 e suas alterações): arts. 14 a 18, 23 a 25' },
  { id: '4.4', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.4 Dos crimes contra o patrimônio, arts. 155 a 180' },
  { id: '4.5', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.5 Dos crimes praticados por funcionário público contra a Administração em geral, arts. 312 a 327' },
  { id: '4.6', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.6 Código de Processo Penal (Lei nº 3.689/1941 e suas alterações): arts. 301 e 302' },
  { id: '4.7', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.7 Noções das normas do Código de Trânsito Brasileiro (Lei nº 9.503/1997 e suas alterações): arts 161 a 310' },
  { id: '4.8', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.8 Noções do Estatuto da Criança e do Adolescente (Lei nº 8.069/1990 e suas alterações)' },
  { id: '4.9', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.9 Noções do Estatuto do Idoso (Lei nº 10.741/2003 e suas alterações)' },
  { id: '4.10', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.10 Noções sobre segurança individual, coletiva e de instalações' },
  { id: '4.11', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.11 Noções de primeiros socorros' },
  { id: '4.12', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.12 Noções sobre a Política Nacional de Resíduos Sólidos, seus fins e mecanismos' },
  { id: '4.13', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.13 Noções sobre a Política Nacional do Meio Ambiente, seus fins e mecanismos' },
  { id: '4.14', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.14 Noções de Relações humanas' },
  { id: '4.15', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.15 Trabalho em equipe' },
  { id: '4.16', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.16 Relacionamento interpessoal' },
  { id: '4.17', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.17 Comportamento profissional: atitudes no serviço, qualidade no atendimento ao público, comunicabilidade, apresentação, atenção, cortesia, interesse, presteza, eficiência, tolerância, discrição, objetividade, capacidade de liderança' },
  { id: '4.18', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.18 Código de Posturas do Município de Imperatriz – MA' },
  { id: '4.19', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.19 Aspectos geográficos, históricos e políticos do Município de Imperatriz – MA' },
  { id: '4.20', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.20 Administração Pública: Conceito' },
  { id: '4.21', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.21 Poderes e deveres do administrador público' },
  { id: '4.22', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.22 Organização administrativa brasileira: princípios, espécies, formas e características' },
  { id: '4.23', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.23 Concentração e Desconcentração' },
  { id: '4.24', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.24 Poderes Administrativos: poder vinculado, poder discricionário, poder hierárquico, poder disciplinar, poder regulamentar e poder de polícia' },
  { id: '4.25', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.25 Atos Administrativos: Conceitos e requisitos, Atributos, Classificação, Motivação, Invalidação' },
  { id: '4.26', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.26 Serviços Públicos: conceitos: classificação; regulamentação; controle; permissão; concessão e autorização' },
  { id: '4.27', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.27 Regime Estatutário dos Servidores Públicos do Município de Imperatriz – MA' },
  { id: '4.28', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.28 Crimes contra a Administração Pública' },
  { id: '4.29', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.29 Abuso de autoridade (Lei nº 4.898/1965 e suas alterações)' },
  { id: '4.30', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.30 Estatuto Geral da Guarda Municipal (Lei nº 13.022/2014 e suas alterações)' },
  { id: '4.31', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.31 Lei 1.694/2017 (Dispõe sobre a criação, a organização e a estrutura da Guarda Municipal de Imperatriz – MA)' },
  { id: '4.32', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.32 Estatuto do Desarmamento (Lei nº 10.826/03 e suas alterações): arts. 12 a 21' },
  { id: '4.33', disciplinaId: '4', disciplina: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', titulo: '4.33 Lei de Drogas (Lei. nº 11.343/06 e suas alterações): arts. 33 a 37' }
];

const DISCIPLINAS = [
  { id: '1', nome: 'Língua Portuguesa', parte: 'PARTE GERAL', total: 13 },
  { id: '2', nome: 'Raciocínio Lógico', parte: 'PARTE GERAL', total: 17 },
  { id: '3', nome: 'Noções de Informática', parte: 'PARTE GERAL', total: 12 },
  { id: '4', nome: 'Guarda Municipal', parte: 'CONHECIMENTOS ESPECÍFICOS', total: 33 }
];

// ============================================================================
// 2. ARMAZENAMENTO SEPARADO: PROGRESSO vs. CACHE (COM LIMPEZA AUTOMÁTICA)
// ============================================================================
const STORAGE_PROGRESS_KEY = 'gm_itz_fsadu_progress_v1';
const STORAGE_CACHE_KEY = 'gm_itz_fsadu_cache_v1';
const STORAGE_API_KEY = 'gm_itz_fsadu_gemini_key_v1';

const DEFAULT_PROGRESS = {
  darkMode: false,
  dailyGoal: 30,
  totalStudySeconds: 0,
  streak: { count: 0, lastDate: null },
  dailyStats: {}, // { 'YYYY-MM-DD': { questions: 0, correct: 0, seconds: 0 } }
  topicStatus: {}, // { '1.1': 'nao_iniciado' | 'estudando' | 'concluido' | 'revisar' }
  topicStats: {}, // { '1.1': { done: 0, correct: 0 } }
  practicalResults: {}, // { '1.1': { selectedBySentence: { 0: 'palavra' }, loggedErrorKeys: {} } }
  revisions: [], // [{ id, assuntoId, stage, dueDate, completed }]
  errorNotebook: [], // [{ id, assuntoId, disciplina, textoBase, enunciado, alternativas, userAnswer, correctAnswer, explanation, reviewed, date }]
  simuladosHistory: [] // [{ id, assuntoId, date, durationSeconds, scorePercent, correctCount, totalCount, answers, questions }]
};

function safeGetStorage(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return true;
    window.localStorage.setItem(key, value);
    return true;
  } catch (_) {
    return false;
  }
}

function loadProgressData() {
  const raw = safeGetStorage(STORAGE_PROGRESS_KEY);
  if (!raw) return { ...DEFAULT_PROGRESS };
  try {
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streak: { ...DEFAULT_PROGRESS.streak, ...(parsed?.streak || {}) },
      dailyStats: parsed?.dailyStats || {},
      topicStatus: parsed?.topicStatus || {},
      topicStats: parsed?.topicStats || {},
      practicalResults: parsed?.practicalResults || {},
      revisions: Array.isArray(parsed?.revisions) ? parsed.revisions : [],
      errorNotebook: Array.isArray(parsed?.errorNotebook) ? parsed.errorNotebook : [],
      simuladosHistory: Array.isArray(parsed?.simuladosHistory) ? parsed.simuladosHistory : []
    };
  } catch (_) {
    return { ...DEFAULT_PROGRESS };
  }
}

function saveProgressData(progressObj) {
  const serialized = JSON.stringify(progressObj);
  if (!safeSetStorage(STORAGE_PROGRESS_KEY, serialized)) {
    try {
      window.localStorage?.removeItem(STORAGE_CACHE_KEY);
    } catch (_) {}
    safeSetStorage(STORAGE_PROGRESS_KEY, serialized);
  }
}

function loadCacheData() {
  const raw = safeGetStorage(STORAGE_CACHE_KEY);
  if (!raw) return { theory: {}, fsadu: {} };
  try {
    const parsed = JSON.parse(raw);
    return {
      theory: parsed?.theory && typeof parsed.theory === 'object' ? parsed.theory : {},
      fsadu: parsed?.fsadu && typeof parsed.fsadu === 'object' ? parsed.fsadu : {}
    };
  } catch (_) {
    return { theory: {}, fsadu: {} };
  }
}

function saveCacheData(cacheObj) {
  let current = {
    theory: { ...(cacheObj?.theory || {}) },
    fsadu: { ...(cacheObj?.fsadu || {}) }
  };

  if (safeSetStorage(STORAGE_CACHE_KEY, JSON.stringify(current))) {
    return current;
  }

  const theoryKeys = Object.keys(current.theory);
  const fsaduKeys = Object.keys(current.fsadu);

  while (theoryKeys.length > 0 || fsaduKeys.length > 0) {
    if (fsaduKeys.length > 0) {
      const oldestFsadu = fsaduKeys.shift();
      delete current.fsadu[oldestFsadu];
    } else if (theoryKeys.length > 0) {
      const oldestTheory = theoryKeys.shift();
      delete current.theory[oldestTheory];
    }
    if (safeSetStorage(STORAGE_CACHE_KEY, JSON.stringify(current))) {
      return current;
    }
  }

  return { theory: {}, fsadu: {} };
}

function resolveApiKey(explicitKey = '') {
  if (explicitKey && explicitKey.trim()) return explicitKey.trim();
  const saved = safeGetStorage(STORAGE_API_KEY);
  if (saved && saved.trim()) return saved.trim();
  if (typeof window !== 'undefined' && window.GEMINI_API_KEY && String(window.GEMINI_API_KEY).trim()) {
    return String(window.GEMINI_API_KEY).trim();
  }
  return '';
}

function saveApiKey(key) {
  const clean = (key || '').trim();
  if (!clean) return;
  if (typeof window !== 'undefined') {
    window.GEMINI_API_KEY = clean;
  }
  safeSetStorage(STORAGE_API_KEY, clean);
}

// ============================================================================
// 3. SERVIÇO GEMINI (EXCLUSIVAMENTE gemini-3.5-flash, TIMEOUT 4 minutos)
// ============================================================================
const GEMINI_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
];
const GEMINI_TIMEOUT_MS = 280000;

function parseJsonResponse(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('A IA retornou uma resposta vazia.');
  }
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  }
  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Falha ao interpretar resposta JSON da IA: ${err.message}`);
  }
}

async function callGeminiUmModelo(payload, customKey = '', modelo) {
  const apiKey = resolveApiKey(customKey);
  if (!apiKey) {
    throw new Error('Chave GEMINI_API_KEY não configurada. Informe sua chave para gerar o conteúdo.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status} ${response.statusText}`;
      try {
        const errBody = await response.json();
        if (errBody?.error?.message) {
          detail = errBody.error.message;
        }
      } catch (_) {}
      throw new Error(detail);
    }

    const json = await response.json();
    const candidate = json?.candidates?.[0];
    if (!candidate) {
    throw new Error(`Tempo limite de 280 segundos excedido ao aguardar o modelo ${modelo}.`);
    }
    if (candidate.finishReason === 'MAX_TOKENS') {
      throw new Error('A resposta atingiu o limite de tokens (MAX_TOKENS). Tente novamente.');
    }
    const text = candidate?.content?.parts?.[0]?.text;
    return parseJsonResponse(text);
  } catch (err) {
    if (err?.name === 'AbortError') {
          throw new Error(`Tempo limite de 4 minutos e 40 segundos excedido ao aguardar o modelo ${modelo}.`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
async function callGemini35Flash(payload, customKey = '') {
  let ultimoErro = null;
  for (const modelo of GEMINI_MODELS) {
    try {
      return await callGeminiUmModelo(payload, customKey, modelo);
    } catch (err) {
      ultimoErro = err;
      console.warn(`Falhou no ${modelo}, tentando o próximo...`, err);
    }
  }
  throw ultimoErro;
}
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function gerarTeoriaCompleta(assunto, customKey = '') {
  const prompt = `Você é um professor especialista em concursos públicos, focado na banca FSADU (Fundação Sousândrade) e no concurso da Guarda Municipal de Imperatriz-MA.

Gere uma AULA DIDÁTICA, VISUAL e OBJETIVA exclusivamente sobre:
Disciplina: ${assunto.disciplina} (${assunto.parte})
Assunto: ${assunto.titulo}

REGRAS OBRIGATÓRIAS:
1. Foque exclusivamente neste tópico, com linguagem simples para qualquer iniciante entender. Explique termos jurídicos na primeira vez que aparecerem.
2. Na base legal e nas frases do exercício, cite lei/artigo apenas se tiver certeza absoluta. NUNCA invente lei ou artigo. Sem certeza, use frase conceitual do assunto ou escreva "conferir na lei seca".
3. Gere também o exercício prático "Complete o trecho" com EXATAMENTE 3 frases do assunto, cada uma contendo exatamente o marcador "______" (seis underlines) como lacuna, com 1 palavra/expressão correta ("respostaCerta") e 3 palavras/expressões erradas plausíveis ("distratores") embaralhadas em "opcoes" (4 itens no total por frase), além de "explicacaoCurta" de 1 a 2 linhas.`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.4,
      responseSchema: {
        type: 'OBJECT',
        properties: {
          tituloComEmoji: { type: 'STRING' },
          fraseSimples: { type: 'STRING' },
          mapaMental: {
            type: 'OBJECT',
            properties: {
              centro: { type: 'STRING' },
              galhos: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    titulo: { type: 'STRING' },
                    detalhe: { type: 'STRING' }
                  },
                  required: ['titulo', 'detalhe']
                }
              }
            },
            required: ['centro', 'galhos']
          },
          blocosExplicacao: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                emoji: { type: 'STRING' },
                titulo: { type: 'STRING' },
                explicacaoCurta: { type: 'STRING' },
                exemploGuarda: { type: 'STRING' }
              },
              required: ['emoji', 'titulo', 'explicacaoCurta', 'exemploGuarda']
            }
          },
          baseLegal: { type: 'STRING' },
          tabelaComparativa: {
            type: 'OBJECT',
            properties: {
              titulo: { type: 'STRING' },
              colunas: { type: 'ARRAY', items: { type: 'STRING' } },
              linhas: { type: 'ARRAY', items: { type: 'ARRAY', items: { type: 'STRING' } } }
            },
            required: ['titulo', 'colunas', 'linhas']
          },
          fluxogramaSimples: {
            type: 'OBJECT',
            properties: {
              titulo: { type: 'STRING' },
              etapas: { type: 'ARRAY', items: { type: 'STRING' } }
            },
            required: ['titulo', 'etapas']
          },
          pegadinhasAlertas: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                errado: { type: 'STRING' },
                certo: { type: 'STRING' }
              },
              required: ['errado', 'certo']
            }
          },
          resumoCartoes: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                titulo: { type: 'STRING' },
                texto: { type: 'STRING' }
              },
              required: ['titulo', 'texto']
            }
          },
          exercicioCompleteTrecho: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                fraseComLacuna: { type: 'STRING' },
                respostaCerta: { type: 'STRING' },
                distratores: { type: 'ARRAY', items: { type: 'STRING' } },
                explicacaoCurta: { type: 'STRING' }
              },
              required: ['fraseComLacuna', 'respostaCerta', 'distratores', 'explicacaoCurta']
            }
          }
        },
        required: [
          'tituloComEmoji',
          'fraseSimples',
          'mapaMental',
          'blocosExplicacao',
          'baseLegal',
          'pegadinhasAlertas',
          'resumoCartoes',
          'exercicioCompleteTrecho'
        ]
      }
    }
  };

  const parsed = await callGemini35Flash(payload, customKey);

  // Normaliza as 3 frases garantindo 4 opções embaralhadas (1 certa + 3 erradas plausíveis)
  if (Array.isArray(parsed?.exercicioCompleteTrecho)) {
    parsed.exercicioCompleteTrecho = parsed.exercicioCompleteTrecho.slice(0, 3).map((item) => {
      const certa = String(item?.respostaCerta || '').trim();
      const dists = (Array.isArray(item?.distratores) ? item.distratores : [])
        .map((d) => String(d || '').trim())
        .filter((d) => d && d.toLowerCase() !== certa.toLowerCase())
        .slice(0, 3);
      while (dists.length < 3) {
        dists.push(`Opção ${dists.length + 1}`);
      }
      const opcoes = shuffleArray([certa, ...dists]);
      let frase = String(item?.fraseComLacuna || '');
      if (!frase.includes('______')) {
        frase = `${frase} ______`.trim();
      }
      return {
        fraseComLacuna: frase,
        respostaCerta: certa,
        opcoes,
        explicacaoCurta: String(item?.explicacaoCurta || '').trim()
      };
    });
  }

  return parsed;
}

async function gerar25QuestoesFixacao(assunto, resumoTeoria, customKey = '') {
  const prompt = `Com base exclusivamente no assunto abaixo do concurso da Guarda Municipal de Imperatriz-MA (Banca FSADU):
Disciplina: ${assunto.disciplina}
Assunto: ${assunto.titulo}
Resumo da aula: ${(resumoTeoria || '').slice(0, 1800)}

Gere EXATAMENTE 25 QUESTÕES DE FIXAÇÃO inéditas, nível MÉDIO, do conteúdo da aula, com 5 alternativas (A a E), índice da correta (0 a 4), explicação da alternativa correta e explicação das erradas.`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.5,
      responseSchema: {
        type: 'OBJECT',
        properties: {
          questoesFixacao: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                numero: { type: 'INTEGER' },
                enunciado: { type: 'STRING' },
                alternativas: { type: 'ARRAY', items: { type: 'STRING' } },
                corretaIndex: { type: 'INTEGER' },
                explicacaoCorreta: { type: 'STRING' },
                explicacaoErradas: { type: 'ARRAY', items: { type: 'STRING' } }
              },
              required: ['numero', 'enunciado', 'alternativas', 'corretaIndex', 'explicacaoCorreta', 'explicacaoErradas']
            }
          }
        },
        required: ['questoesFixacao']
      }
    }
  };

  const res = await callGemini35Flash(payload, customKey);
  return Array.isArray(res?.questoesFixacao) ? res.questoesFixacao : [];
}

async function gerar12QuestoesFsaduDificil(assunto, questoesAnteriores = [], customKey = '', onStep = null) {
  const evitar = (questoesAnteriores || []).slice(0, 8).map(q => (q.enunciado || '').slice(0, 50)).join(' | ');

  const gerarBloco15 = async (inicio, extra = '') => {
    const prompt = `Você é examinador da banca FSADU para o concurso da Guarda Municipal de Imperatriz-MA.

Elabore EXATAMENTE 12 QUESTÕES INÉDITAS (números ${inicio} a ${inicio + 11}), nível DIFÍCIL, exclusivamente sobre:
Disciplina: ${assunto.disciplina} (${assunto.parte})
Assunto: ${assunto.titulo}

REGRAS:
- Questões 100% inéditas (não repita: ${evitar} ${extra}).
- Estilo FSADU difícil: texto-base / situação-problema da Guarda Municipal em Imperatriz-MA, lei seca aplicada (sem inventar artigos/leis) e 5 alternativas (A a E) muito parecidas.
- Comentário detalhado explicando a correta e o erro das demais.`;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.6,
        responseSchema: {
          type: 'OBJECT',
          properties: {
            questoes: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  numero: { type: 'INTEGER' },
                  textoBase: { type: 'STRING' },
                  enunciado: { type: 'STRING' },
                  alternativas: { type: 'ARRAY', items: { type: 'STRING' } },
                  corretaIndex: { type: 'INTEGER' },
                  comentarioDetalhado: { type: 'STRING' }
                },
                required: ['numero', 'enunciado', 'alternativas', 'corretaIndex', 'comentarioDetalhado']
              }
            }
          },
          required: ['questoes']
        }
      }
    };

    const res = await callGemini35Flash(payload, customKey);
    return Array.isArray(res?.questoes) ? res.questoes : [];
  };

  if (onStep) onStep('Gerando questões 1 a 12 (Nível Difícil FSADU)...');
  const parte1 = await gerarBloco15(1);


  return [...parte1].map((q, idx) => ({ ...q, numero: idx + 1 }));
}

// ============================================================================
// 4. UTILITÁRIOS DE DATA E FORMATAÇÃO
// ============================================================================
function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addDaysStr(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatSeconds(sec) {
  const safeSec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(safeSec / 3600);
  const m = Math.floor((safeSec % 3600) / 60);
  const s = safeSec % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ============================================================================
// 5. ERROR BOUNDARY (NUNCA DEIXA FICAR TELA BRANCA)
// ============================================================================
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Ocorreu um erro inesperado ao renderizar o aplicativo.'
    };
  }

  componentDidCatch(error, info) {
    console.error('Erro capturado pelo ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-zinc-950 border border-zinc-800 rounded-3xl p-6 text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-orange-500 mx-auto" />
            <h2 className="text-lg font-extrabold">Ops! Algo saiu do esperado</h2>
            <p className="text-xs text-zinc-300 bg-black p-3 rounded-xl border border-zinc-800 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm transition"
            >
              Recarregar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// 6. PLAYER DE ÁUDIO EM PORTUGUÊS (LÊ APENAS O TEXTO DA EXPLICAÇÃO)
// ============================================================================
function AudioTheoryPlayer({ theoryData, assuntoTitulo, darkMode }) {
  const [status, setStatus] = useState('stopped'); // 'stopped' | 'playing' | 'paused'
  const [rate, setRate] = useState(1);
  const [chunkIdx, setChunkIdx] = useState(0);
  const chunksRef = useRef([]);
  const stoppedRef = useRef(true);

  const buildChunks = () => {
    if (!theoryData) return [];
    const blocosTxt = Array.isArray(theoryData.blocosExplicacao)
      ? theoryData.blocosExplicacao
          .map((b) => `${b?.titulo || ''}. ${b?.explicacaoCurta || ''}. Exemplo na Guarda Municipal: ${b?.exemploGuarda || ''}.`)
          .join(' ')
      : theoryData.conceitoPassoAPasso || '';

    const pegadinhasTxt = Array.isArray(theoryData.pegadinhasAlertas)
      ? theoryData.pegadinhasAlertas
          .map((p) => `Pegadinha: não confunda ${p?.errado || ''} com ${p?.certo || ''}.`)
          .join(' ')
      : Array.isArray(theoryData.pegadinhasBanca)
      ? theoryData.pegadinhasBanca.join('. ')
      : '';

    const resumoTxt = Array.isArray(theoryData.resumoCartoes)
      ? theoryData.resumoCartoes.map((c) => `${c?.titulo || ''}: ${c?.texto || ''}.`).join(' ')
      : theoryData.resumo5Minutos || '';

    const fullText = [
      `Aula sobre ${assuntoTitulo}.`,
      theoryData.fraseSimples ? `Em resumo: ${theoryData.fraseSimples}.` : '',
      theoryData.oQueFsaduCobra ? `O que a FSADU cobra: ${theoryData.oQueFsaduCobra}.` : '',
      blocosTxt,
      theoryData.baseLegal ? `Base legal: ${theoryData.baseLegal}.` : '',
      theoryData.exemplosPraticos ? `Exemplos práticos: ${theoryData.exemplosPraticos}.` : '',
      pegadinhasTxt,
      resumoTxt ? `Resumo de revisão em 5 minutos: ${resumoTxt}.` : ''
    ]
      .filter(Boolean)
      .join('\n\n');

    const sentences = fullText
      .replace(/[#*_`]/g, '')
      .split(/(?<=[.!?])\s+|\n+/)
      .map(s => s.trim())
      .filter(Boolean);

    const out = [];
    let acc = '';
    for (const s of sentences) {
      if ((acc + ' ' + s).length > 220) {
        if (acc) out.push(acc.trim());
        acc = s;
      } else {
        acc += (acc ? ' ' : '') + s;
      }
    }
    if (acc) out.push(acc.trim());
    return out;
  };

  useEffect(() => {
    return () => {
      stoppedRef.current = true;
      try {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      } catch (_) {}
    };
  }, [assuntoTitulo]);

  const speakIndex = (idx, playbackRate) => {
    try {
      if (typeof window === 'undefined' || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const list = chunksRef.current;
      if (idx >= list.length) {
        stoppedRef.current = true;
        setStatus('stopped');
        setChunkIdx(0);
        return;
      }
      setChunkIdx(idx);
      const utter = new SpeechSynthesisUtterance(list[idx]);
      utter.lang = 'pt-BR';
      utter.rate = playbackRate;
      const voices = window.speechSynthesis.getVoices() || [];
      const ptVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('pt-br')) || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('pt'));
      if (ptVoice) utter.voice = ptVoice;

      utter.onend = () => {
        if (!stoppedRef.current) {
          speakIndex(idx + 1, playbackRate);
        }
      };
      utter.onerror = () => {
        if (!stoppedRef.current) {
          setStatus('stopped');
        }
      };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      setStatus('stopped');
    }
  };

  const handlePlay = () => {
    try {
      if (status === 'paused' && typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.resume();
        setStatus('playing');
        return;
      }
      chunksRef.current = buildChunks();
      stoppedRef.current = false;
      setStatus('playing');
      speakIndex(chunkIdx, rate);
    } catch (_) {
      setStatus('stopped');
    }
  };

  const handlePause = () => {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis && status === 'playing') {
        window.speechSynthesis.pause();
        setStatus('paused');
      }
    } catch (_) {}
  };

  const handleStop = () => {
    stoppedRef.current = true;
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
    setStatus('stopped');
    setChunkIdx(0);
  };

  const handleSpeed = (newRate) => {
    setRate(newRate);
    if (status === 'playing') {
      speakIndex(chunkIdx, newRate);
    }
  };

  const pct = chunksRef.current.length > 0
    ? Math.min(100, Math.round(((chunkIdx + 1) / chunksRef.current.length) * 100))
    : 0;

  return (
    <div className={`p-4 rounded-2xl border transition-all ${
      darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-orange-50/70 border-orange-200'
    }`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-sm">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Ouvir aula</h4>
            <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {status === 'playing'
                ? `Lendo explicação... (${pct}%)`
                : status === 'paused'
                ? 'Leitura pausada'
                : 'Voz do navegador em português (PT-BR)'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {status !== 'playing' ? (
            <button
              type="button"
              onClick={handlePlay}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-sm transition active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              {status === 'paused' ? 'Continuar' : 'Ouvir aula'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm shadow-sm transition active:scale-95"
            >
              <Pause className="w-4 h-4 fill-current" />
              Pausar
            </button>
          )}

          {status !== 'stopped' && (
            <button
              type="button"
              onClick={handleStop}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-sm border transition ${
                darkMode
                  ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Parar
            </button>
          )}

          <div className={`flex items-center rounded-xl p-1 border ${
            darkMode ? 'bg-black border-zinc-800' : 'bg-white border-orange-200'
          }`}>
            {[1, 1.25, 1.5, 2].map((spd) => (
              <button
                type="button"
                key={spd}
                onClick={() => handleSpeed(spd)}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition ${
                  rate === spd
                    ? 'bg-orange-500 text-white'
                    : darkMode
                    ? 'text-zinc-400 hover:text-white'
                    : 'text-zinc-600 hover:text-orange-600'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {status !== 'stopped' && (
        <div className="mt-3 w-full h-1.5 rounded-full bg-orange-200/40 overflow-hidden">
          <div className="h-full bg-orange-500 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. EXERCÍCIO PRÁTICO INTERATIVO: 🎮 COMPLETE O TRECHO
// ============================================================================
function CompleteTrechoExercise({
  items,
  assunto,
  savedResult,
  onSelectWord,
  onRetryItem,
  darkMode
}) {
  const [draggedWord, setDraggedWord] = useState(null);
  const [dragOverIdx, setDragOverIdx] = useState(null);
  const [disciplinaAberta, setDisciplinaAberta] = useState(null);
  if (!Array.isArray(items) || items.length === 0) return null;

  const selectedMap = savedResult?.selectedBySentence || {};
  const acertosCount = items.reduce((acc, item, idx) => {
    const chosen = selectedMap[idx];
    if (!chosen) return acc;
    return acc + (chosen.trim().toLowerCase() === String(item.respostaCerta || '').trim().toLowerCase() ? 1 : 0);
  }, 0);

  const renderSentenceWithGap = (frase, chosenWord, isAnswered, isCorrect, idx) => {
    const rawFrase = String(frase || '______');
    const parts = rawFrase.split('______');

    const gapBadge = (
      <span
        onDragOver={(e) => {
          if (!isAnswered) {
            e.preventDefault();
            setDragOverIdx(idx);
          }
        }}
        onDragLeave={() => setDragOverIdx(null)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOverIdx(null);
          if (isAnswered) return;
          const word = e.dataTransfer?.getData('text/plain') || draggedWord;
          if (word) onSelectWord(idx, word, itemObj);
          setDraggedWord(null);
        }}
        className={`inline-block min-w-[110px] px-3 py-0.5 mx-1 rounded-xl border-2 text-center font-extrabold text-xs sm:text-sm align-baseline transition ${
          isAnswered
            ? isCorrect
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500'
              : 'bg-rose-500/20 border-rose-500 text-rose-500'
            : dragOverIdx === idx
            ? 'bg-orange-500/20 border-orange-500 text-orange-500 scale-105'
            : darkMode
            ? 'bg-zinc-900 border-dashed border-orange-500 text-orange-400'
            : 'bg-orange-50 border-dashed border-orange-500 text-orange-600'
        }`}
      >
        {chosenWord || '______'}
      </span>
    );

    if (parts.length === 1) {
      return (
        <span>
          {parts[0]} {gapBadge}
        </span>
      );
    }

    return (
      <span>
        {parts.map((part, pIdx) => (
          <React.Fragment key={pIdx}>
            {part}
            {pIdx < parts.length - 1 && gapBadge}
          </React.Fragment>
        ))}
      </span>
    );
  };

  let itemObj = null;

  return (
    <section
      className={`p-5 sm:p-6 rounded-3xl border space-y-5 ${
        darkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-black'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gamepad2 className="w-5 h-5 text-orange-500" />
          <h3 className="text-base sm:text-lg font-extrabold text-orange-500">
            🎮 Complete o trecho
          </h3>
        </div>
        <span className="px-3 py-1 rounded-xl bg-orange-500 text-white text-xs font-extrabold">
          Exercícios práticos: {acertosCount} de {items.length} acertos
        </span>
      </div>

      <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
        Toque na palavra no celular (ou arraste no computador) para encaixar na lacuna.
      </p>

      <div className="space-y-4">
        {items.slice(0, 3).map((item, idx) => {
          itemObj = item;
          const chosen = selectedMap[idx];
          const isAnswered = Boolean(chosen);
          const isCorrect =
            isAnswered &&
            chosen.trim().toLowerCase() === String(item.respostaCerta || '').trim().toLowerCase();
          const options = Array.isArray(item.opcoes) && item.opcoes.length > 0
            ? item.opcoes
            : [item.respostaCerta, ...((item.distratores || []).slice(0, 3))].filter(Boolean);

          return (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-2xl border space-y-3.5 ${
                darkMode ? 'bg-black border-zinc-800' : 'bg-zinc-50 border-zinc-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-orange-500 text-white text-xs font-extrabold shrink-0">
                  Frase {idx + 1}
                </span>
                {isAnswered && (
                  <button
                    type="button"
                    onClick={() => onRetryItem(idx)}
                    className={`px-3 py-1 rounded-xl text-xs font-extrabold border flex items-center gap-1 shrink-0 ${
                      darkMode
                        ? 'bg-zinc-900 border-zinc-700 text-orange-400 hover:border-orange-500'
                        : 'bg-white border-zinc-300 text-orange-600 hover:border-orange-500'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Refazer
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-base font-bold leading-relaxed">
                {renderSentenceWithGap(item.fraseComLacuna, chosen, isAnswered, isCorrect, idx)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {options.slice(0, 4).map((opt, oIdx) => {
                  const optStr = String(opt || '');
                  const isThisChosen = isAnswered && chosen === optStr;
                  const isThisRight =
                    isAnswered &&
                    optStr.trim().toLowerCase() === String(item.respostaCerta || '').trim().toLowerCase();

                  let btnCls = darkMode
                    ? 'bg-zinc-950 border-zinc-800 text-white hover:border-orange-500'
                    : 'bg-white border-zinc-300 text-black hover:border-orange-500';

                  if (isAnswered) {
                    if (isThisRight) {
                      btnCls = 'bg-emerald-500/20 border-emerald-500 text-emerald-500 font-extrabold';
                    } else if (isThisChosen) {
                      btnCls = 'bg-rose-500/20 border-rose-500 text-rose-500 font-extrabold';
                    } else {
                      btnCls = darkMode
                        ? 'bg-zinc-950/50 border-zinc-800/60 text-zinc-500 opacity-60'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      type="button"
                      key={oIdx}
                      disabled={isAnswered}
                      draggable={!isAnswered}
                      onDragStart={(e) => {
                        if (isAnswered) return;
                        setDraggedWord(optStr);
                        try {
                          e.dataTransfer?.setData('text/plain', optStr);
                        } catch (_) {}
                      }}
                      onClick={() => {
                        if (!isAnswered) {
                          onSelectWord(idx, optStr, item);
                        }
                      }}
                      className={`min-h-[48px] px-4 py-3 rounded-2xl border-2 text-xs sm:text-sm font-bold text-center transition active:scale-[0.98] ${btnCls}`}
                    >
                      {optStr}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-500'
                      : 'bg-rose-500/10 border-rose-500/40 text-rose-500'
                  }`}
                >
                  <span className="font-extrabold block mb-0.5">
                    {isCorrect
                      ? '✅ Acertou!'
                      : `❌ Errou! Resposta correta: "${item.respostaCerta}"`}
                  </span>
                  <span className={darkMode ? 'text-zinc-200' : 'text-zinc-800'}>
                    {item.explicacaoCurta}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ============================================================================
// 8. APLICAÇÃO PRINCIPAL (100% LOCAL, SEM LOGIN, ABRE DIRETO NO DASHBOARD)
// ============================================================================
function StudyAppContent() {
  const [progress, setProgress] = useState(() => loadProgressData());
  const [cache, setCache] = useState(() => loadCacheData());
  const [apiKey, setApiKey] = useState(() => resolveApiKey(''));
  const [apiKeyDraft, setApiKeyDraft] = useState('');

  // Navegação e Telas
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'edital' | 'assunto' | 'erros' | 'revisoes' | 'simulados' | 'config'
  const [selectedAssuntoId, setSelectedAssuntoId] = useState('1.1');
  const [assuntoMode, setAssuntoMode] = useState('teoria'); // 'teoria' | 'fsadu'

  // Filtros do Edital
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [selectedDisciplinaFilter, setSelectedDisciplinaFilter] = useState('todas');

  // Estados de Geração com IA
  const [loadingTheory, setLoadingTheory] = useState(false);
  const [loadingTheoryStep, setLoadingTheoryStep] = useState('');
  const [errorTheory, setErrorTheory] = useState(null);

  const [loadingFsadu, setLoadingFsadu] = useState(false);
  const [loadingFsaduStep, setLoadingFsaduStep] = useState('');
  const [errorFsadu, setErrorFsadu] = useState(null);

  // Questões de Fixação (25 questões médias)
  const [fixacaoAnswers, setFixacaoAnswers] = useState({});
  const [fixacaoShowGabarito, setFixacaoShowGabarito] = useState({});
  const [revealAllFixacao, setRevealAllFixacao] = useState(false);

  // Simulado 12 questões FSADU - Difícil
  const [simuladoActive, setSimuladoActive] = useState(false);
  const [simuladoAnswers, setSimuladoAnswers] = useState({});
  const [simuladoCurrentIdx, setSimuladoCurrentIdx] = useState(0);
  const [simuladoElapsedSec, setSimuladoElapsedSec] = useState(0);
  const [simuladoFinishedResult, setSimuladoFinishedResult] = useState(null);

  // Caderno de Erros
  const [erroFilterDisciplina, setErroFilterDisciplina] = useState('todas');
  const [redoErrorState, setRedoErrorState] = useState({});

  // Cronômetro manual (salva a cada 30s ou ao pausar)
  const [timerRunning, setTimerRunning] = useState(false);
  const [displaySeconds, setDisplaySeconds] = useState(() => loadProgressData().totalStudySeconds || 0);
  const pendingSecondsRef = useRef(0);
  const activeTheoryRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  useEffect(() => {
    saveProgressData(progress);
  }, [progress]);

  useEffect(() => {
    const savedCache = saveCacheData(cache);
    if (
      Object.keys(savedCache.theory).length !== Object.keys(cache.theory).length ||
      Object.keys(savedCache.fsadu).length !== Object.keys(cache.fsadu).length
    ) {
      setCache(savedCache);
    }
  }, [cache]);

  const applyTimeDelta = (deltaSec, theoryMeta = activeTheoryRef.current) => {
    if (!deltaSec || deltaSec <= 0) return;
    const today = getTodayStr();
    const yesterday = addDaysStr(-1);

    setProgress((prev) => {
      const prevDay = prev.dailyStats?.[today] || { questions: 0, correct: 0, seconds: 0 };
      const prevStreak = prev.streak || { count: 0, lastDate: null };
      let nextStreakCount = prevStreak.count || 0;
      if (prevStreak.lastDate === today) {
        // mantém
      } else if (prevStreak.lastDate === yesterday) {
        nextStreakCount = nextStreakCount + 1;
      } else {
        nextStreakCount = 1;
      }

      const updated = {
        ...prev,
        totalStudySeconds: (prev.totalStudySeconds || 0) + deltaSec,
        ...(theoryMeta ? {
  theorySecondsByDisciplina: {
    ...(prev.theorySecondsByDisciplina || {}),
    [theoryMeta.disciplinaId]: ((prev.theorySecondsByDisciplina || {})[theoryMeta.disciplinaId] || 0) + deltaSec,
  },
  theorySecondsByAssunto: {
    ...(prev.theorySecondsByAssunto || {}),
    [theoryMeta.assuntoId]: ((prev.theorySecondsByAssunto || {})[theoryMeta.assuntoId] || 0) + deltaSec,
  },
  theoryDisciplinaNames: {
    ...(prev.theoryDisciplinaNames || {}),
    [theoryMeta.disciplinaId]: theoryMeta.disciplina,
  },
} : {}),
        streak: { count: nextStreakCount, lastDate: today },
        dailyStats: {
          ...(prev.dailyStats || {}),
          [today]: {
            questions: prevDay.questions || 0,
            correct: prevDay.correct || 0,
            seconds: (prevDay.seconds || 0) + deltaSec
          }
        }
      };
      saveProgressData(updated);
      return updated;
    });
  };

  useEffect(() => {
    const active = timerRunning || (simuladoActive && !simuladoFinishedResult);
    if (!active) {
      if (pendingSecondsRef.current > 0) {
        const flush = pendingSecondsRef.current;
        pendingSecondsRef.current = 0;
        applyTimeDelta(flush);
      }
      return;
    }

    const interval = setInterval(() => {
      setDisplaySeconds((prev) => prev + 1);
      pendingSecondsRef.current += 1;
      if (simuladoActive && !simuladoFinishedResult) {
        setSimuladoElapsedSec((s) => s + 1);
      }
      if (pendingSecondsRef.current >= 30) {
        const batch = pendingSecondsRef.current;
        pendingSecondsRef.current = 0;
        applyTimeDelta(batch);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timerRunning, simuladoActive, simuladoFinishedResult]);

  const registerQuestionActivity = (questionsDone, questionsCorrect) => {
    const today = getTodayStr();
    const yesterday = addDaysStr(-1);

    setProgress((prev) => {
      const prevDay = prev.dailyStats?.[today] || { questions: 0, correct: 0, seconds: 0 };
      const prevStreak = prev.streak || { count: 0, lastDate: null };
      let nextStreakCount = prevStreak.count || 0;
      if (prevStreak.lastDate === today) {
        // mantém
      } else if (prevStreak.lastDate === yesterday) {
        nextStreakCount = nextStreakCount + 1;
      } else {
        nextStreakCount = 1;
      }

      const updated = {
        ...prev,
        streak: { count: nextStreakCount, lastDate: today },
        dailyStats: {
          ...(prev.dailyStats || {}),
          [today]: {
            questions: (prevDay.questions || 0) + questionsDone,
            correct: (prevDay.correct || 0) + questionsCorrect,
            seconds: prevDay.seconds || 0
          }
        }
      };
      saveProgressData(updated);
      return updated;
    });
  };

  const handleSaveApiKey = (rawVal) => {
    const clean = (rawVal || '').trim();
    if (!clean) return;
    saveApiKey(clean);
    setApiKey(clean);
    setApiKeyDraft('');
    showToast('Chave GEMINI_API_KEY salva com sucesso!');
  };

  const currentAssunto = useMemo(
    () => EDITAL_ASSUNTOS.find((a) => a.id === selectedAssuntoId) || EDITAL_ASSUNTOS[0],
    [selectedAssuntoId]
  );

  const fetchTheory = async (assuntoId, force = false) => {
    const assuntoObj = EDITAL_ASSUNTOS.find((a) => a.id === assuntoId);
    if (!assuntoObj) return;
    if (!force && cache.theory[assuntoId]) return;

    setLoadingTheory(true);
    setLoadingTheoryStep('Gerando aula completa no modelo gemini-3.5-flash...');
    setErrorTheory(null);

    try {
      const teoriaObj = await gerarTeoriaCompleta(assuntoObj, apiKey);
      setLoadingTheoryStep('Gerando 25 questões de fixação nível médio...');
      const resumoParaQuestoes =
        teoriaObj?.fraseSimples ||
        (Array.isArray(teoriaObj?.blocosExplicacao)
          ? teoriaObj.blocosExplicacao.map((b) => `${b?.titulo}: ${b?.explicacaoCurta}`).join('\n')
          : teoriaObj?.conceitoPassoAPasso || assuntoObj.titulo);
      const questoesFixacao = await gerar25QuestoesFixacao(assuntoObj, resumoParaQuestoes, apiKey);

      const fullTheory = {
        ...teoriaObj,
        questoesFixacao
      };

      setCache((prev) => ({
        ...prev,
        theory: { ...prev.theory, [assuntoId]: fullTheory }
      }));

      if (force) {
        setProgress((prev) => {
          const nextPrac = { ...(prev.practicalResults || {}) };
          delete nextPrac[assuntoId];
          return { ...prev, practicalResults: nextPrac };
        });
      }
    } catch (err) {
      setErrorTheory(err?.message || 'Erro ao gerar a aula com o modelo gemini-3.5-flash.');
    } finally {
      setLoadingTheory(false);
      setLoadingTheoryStep('');
    }
  };

  const handlePracticalSelectWord = (sentenceIdx, word, item) => {
    const assuntoId = currentAssunto.id;
    const isCorrect = word.trim().toLowerCase() === String(item.respostaCerta || '').trim().toLowerCase();

    registerQuestionActivity(1, isCorrect ? 1 : 0);

    setProgress((prev) => {
      const prevPrac = prev.practicalResults?.[assuntoId] || { selectedBySentence: {}, loggedErrorKeys: {} };
      const nextSelected = { ...(prevPrac.selectedBySentence || {}), [sentenceIdx]: word };
      const nextLogged = { ...(prevPrac.loggedErrorKeys || {}) };

      const tStat = prev.topicStats[assuntoId] || { done: 0, correct: 0 };
      const nextStats = {
        ...prev.topicStats,
        [assuntoId]: {
          done: (tStat.done || 0) + 1,
          correct: (tStat.correct || 0) + (isCorrect ? 1 : 0)
        }
      };

      let nextErrors = prev.errorNotebook || [];
      const errKey = `${sentenceIdx}:${word}`;
      if (!isCorrect && !nextLogged[errKey]) {
        nextLogged[errKey] = true;
        const rawOptions = Array.isArray(item.opcoes) && item.opcoes.length > 0
          ? item.opcoes
          : [item.respostaCerta, ...((item.distratores || []).slice(0, 3))];
        const userIdx = Math.max(0, rawOptions.findIndex((o) => o === word));
        const rightIdx = Math.max(
          0,
          rawOptions.findIndex((o) => String(o).trim().toLowerCase() === String(item.respostaCerta || '').trim().toLowerCase())
        );

        nextErrors = [
          {
            id: `err-prac-${assuntoId}-${sentenceIdx}-${Date.now()}`,
            assuntoId,
            disciplina: currentAssunto.disciplina,
            textoBase: 'Exercício Prático: Complete o trecho',
            enunciado: item.fraseComLacuna,
            alternativas: rawOptions,
            userAnswer: userIdx,
            correctAnswer: rightIdx,
            explanation: `Correta: "${item.respostaCerta}". ${item.explicacaoCurta || ''}`.trim(),
            reviewed: false,
            date: getTodayStr()
          },
          ...nextErrors
        ];
      }

      return {
        ...prev,
        topicStats: nextStats,
        practicalResults: {
          ...(prev.practicalResults || {}),
          [assuntoId]: {
            selectedBySentence: nextSelected,
            loggedErrorKeys: nextLogged
          }
        },
        errorNotebook: nextErrors
      };
    });
  };

  const handlePracticalRetryItem = (sentenceIdx) => {
    const assuntoId = currentAssunto.id;
    setProgress((prev) => {
      const prevPrac = prev.practicalResults?.[assuntoId] || { selectedBySentence: {}, loggedErrorKeys: {} };
      const nextSelected = { ...(prevPrac.selectedBySentence || {}) };
      delete nextSelected[sentenceIdx];
      return {
        ...prev,
        practicalResults: {
          ...(prev.practicalResults || {}),
          [assuntoId]: {
            ...prevPrac,
            selectedBySentence: nextSelected
          }
        }
      };
    });
  };

  const startFsaduSession = () => {
    setSimuladoActive(true);
    setSimuladoAnswers({});
    setSimuladoCurrentIdx(0);
    setSimuladoElapsedSec(0);
    setSimuladoFinishedResult(null);
  };

  const fetchFsadu = async (assuntoId, force = false) => {
    const assuntoObj = EDITAL_ASSUNTOS.find((a) => a.id === assuntoId);
    if (!assuntoObj) return;
    if (!force && Array.isArray(cache.fsadu[assuntoId]) && cache.fsadu[assuntoId].length > 0) {
      startFsaduSession();
      return;
    }

    setLoadingFsadu(true);
    setLoadingFsaduStep('Preparando 12 questões FSADU nível difícil...');
    setErrorFsadu(null);

    try {
      const questoes12 = await gerar12QuestoesFsaduDificil(
        assuntoObj,
        cache.fsadu[assuntoId] || [],
        apiKey,
        (step) => setLoadingFsaduStep(step)
      );

      setCache((prev) => ({
        ...prev,
        fsadu: { ...prev.fsadu, [assuntoId]: questoes12 }
      }));
      startFsaduSession();
    } catch (err) {
      setErrorFsadu(err?.message || 'Erro ao gerar 12 questões FSADU nível difícil.');
    } finally {
      setLoadingFsadu(false);
      setLoadingFsaduStep('');
    }
  };

  const openAssunto = (assuntoId, mode = 'teoria') => {
    setSelectedAssuntoId(assuntoId);
    setAssuntoMode(mode);
    setActiveTab('assunto');
    setFixacaoAnswers({});
    setFixacaoShowGabarito({});
    setRevealAllFixacao(false);
    setSimuladoFinishedResult(null);
    setErrorTheory(null);
    setErrorFsadu(null);

    setProgress((prev) => {
      const curr = prev.topicStatus[assuntoId] || 'nao_iniciado';
      if (curr !== 'nao_iniciado') return prev;
      return {
        ...prev,
        topicStatus: { ...prev.topicStatus, [assuntoId]: 'estudando' }
      };
    });

    if (mode === 'teoria') {
      if (!cache.theory[assuntoId]) {
        fetchTheory(assuntoId, false);
      }
    } else {
      if (!cache.fsadu[assuntoId]) {
        fetchFsadu(assuntoId, false);
      } else {
        startFsaduSession();
      }
    }
  };

  const handleCompleteTheory = () => {
    const id = currentAssunto.id;
    const cycles = [
      { stage: '1 dia', days: 1 },
      { stage: '7 dias', days: 7 },
      { stage: '15 dias', days: 15 },
      { stage: '30 dias', days: 30 }
    ];

    setProgress((prev) => {
      const remaining = (prev.revisions || []).filter((r) => !(r.assuntoId === id && !r.completed));
      const created = cycles.map((c, idx) => ({
        id: `${id}-${c.days}d-${Date.now()}-${idx}`,
        assuntoId: id,
        stage: c.stage,
        dueDate: addDaysStr(c.days),
        completed: false
      }));

      return {
        ...prev,
        topicStatus: { ...prev.topicStatus, [id]: 'concluido' },
        revisions: [...remaining, ...created]
      };
    });

    showToast('Teoria concluída! Revisões de 1, 7, 15 e 30 dias agendadas.');
  };

  const handleAnswerFixacao = (qIdx, optIdx, questao) => {
    if (fixacaoAnswers[qIdx] !== undefined) return;
    const isCorrect = optIdx === questao.corretaIndex;

    setFixacaoAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    setFixacaoShowGabarito((prev) => ({ ...prev, [qIdx]: true }));
    registerQuestionActivity(1, isCorrect ? 1 : 0);

    setProgress((prev) => {
      const tStat = prev.topicStats[currentAssunto.id] || { done: 0, correct: 0 };
      const nextStats = {
        ...prev.topicStats,
        [currentAssunto.id]: {
          done: (tStat.done || 0) + 1,
          correct: (tStat.correct || 0) + (isCorrect ? 1 : 0)
        }
      };

      let nextErrors = prev.errorNotebook || [];
      if (!isCorrect) {
        const exp = [
          questao.explicacaoCorreta || '',
          ...(Array.isArray(questao.explicacaoErradas) ? questao.explicacaoErradas : [])
        ].filter(Boolean).join('\n');

        nextErrors = [
          {
            id: `err-fix-${currentAssunto.id}-${qIdx}-${Date.now()}`,
            assuntoId: currentAssunto.id,
            disciplina: currentAssunto.disciplina,
            textoBase: '',
            enunciado: questao.enunciado,
            alternativas: questao.alternativas || [],
            userAnswer: optIdx,
            correctAnswer: questao.corretaIndex,
            explanation: exp,
            reviewed: false,
            date: getTodayStr()
          },
          ...nextErrors
        ];
      }

      return {
        ...prev,
        topicStats: nextStats,
        errorNotebook: nextErrors
      };
    });
  };

  const handleFinishFsadu = () => {
    const questions = cache.fsadu[currentAssunto.id] || [];
    if (questions.length === 0) return;

    let correctCount = 0;
    const newErrors = [];

    questions.forEach((q, idx) => {
      const ans = simuladoAnswers[idx];
      if (ans === q.corretaIndex) {
        correctCount++;
      } else {
        newErrors.push({
          id: `err-fsadu-${currentAssunto.id}-${idx}-${Date.now()}`,
          assuntoId: currentAssunto.id,
          disciplina: currentAssunto.disciplina,
          textoBase: q.textoBase || '',
          enunciado: q.enunciado,
          alternativas: q.alternativas || [],
          userAnswer: ans !== undefined ? ans : -1,
          correctAnswer: q.corretaIndex,
          explanation: q.comentarioDetalhado || '',
          reviewed: false,
          date: getTodayStr()
        });
      }
    });

    const totalCount = questions.length;
    const scorePercent = Math.round((correctCount / totalCount) * 100);

    if (pendingSecondsRef.current > 0) {
      const flush = pendingSecondsRef.current;
      pendingSecondsRef.current = 0;
      applyTimeDelta(flush);
    }
    registerQuestionActivity(totalCount, correctCount);

    const record = {
      id: `sim-${currentAssunto.id}-${Date.now()}`,
      assuntoId: currentAssunto.id,
      date: new Date().toLocaleString('pt-BR'),
      durationSeconds: simuladoElapsedSec,
      scorePercent,
      correctCount,
      totalCount,
      answers: simuladoAnswers,
      questions
    };

    setProgress((prev) => {
      const tStat = prev.topicStats[currentAssunto.id] || { done: 0, correct: 0 };
      return {
        ...prev,
        topicStats: {
          ...prev.topicStats,
          [currentAssunto.id]: {
            done: (tStat.done || 0) + totalCount,
            correct: (tStat.correct || 0) + correctCount
          }
        },
        errorNotebook: [...newErrors, ...(prev.errorNotebook || [])],
        simuladosHistory: [record, ...(prev.simuladosHistory || [])]
      };
    });

    setSimuladoActive(false);
    setSimuladoFinishedResult(record);
    showToast(`Simulado concluído! Nota: ${scorePercent}%`);
  };

  // Métricas do Dashboard
  const metrics = useMemo(() => {
    const totalAssuntos = EDITAL_ASSUNTOS.length; // 75
    const concluidos = EDITAL_ASSUNTOS.filter((a) => progress.topicStatus[a.id] === 'concluido').length;
    const pctEdital = Math.round((concluidos / totalAssuntos) * 100);

    let feitas = 0;
    let acertos = 0;
    Object.values(progress.topicStats || {}).forEach((st) => {
      feitas += st?.done || 0;
      acertos += st?.correct || 0;
    });
    const erros = Math.max(0, feitas - acertos);
    const pctAcertos = feitas > 0 ? Math.round((acertos / feitas) * 100) : 0;
    const pctErros = feitas > 0 ? 100 - pctAcertos : 0;

    const today = getTodayStr();
    const hojeQuestoes = progress.dailyStats?.[today]?.questions || 0;
    const revisoesPendentesHoje = (progress.revisions || []).filter(
      (r) => !r.completed && r.dueDate <= today
    );

    const porDisciplina = DISCIPLINAS.map((disc) => {
      const itens = EDITAL_ASSUNTOS.filter((a) => a.disciplinaId === disc.id);
      const conc = itens.filter((a) => progress.topicStatus[a.id] === 'concluido').length;
      let qD = 0;
      let cD = 0;
      itens.forEach((a) => {
        const st = progress.topicStats[a.id];
        if (st) {
          qD += st.done || 0;
          cD += st.correct || 0;
        }
      });
      return {
        ...disc,
        concluidos: conc,
        pctProgresso: Math.round((conc / disc.total) * 100),
        questoesFeitas: qD,
        pctAcerto: qD > 0 ? Math.round((cD / qD) * 100) : 0
      };
    });

    const semana = [];
    for (let i = 6; i >= 0; i--) {
      const dStr = addDaysStr(-i);
      const parts = dStr.split('-');
      const st = progress.dailyStats?.[dStr] || { questions: 0, correct: 0 };
      semana.push({
        date: dStr,
        label: `${parts[2]}/${parts[1]}`,
        questions: st.questions || 0,
        correct: st.correct || 0
      });
    }

    const assuntosFracos = EDITAL_ASSUNTOS.map((a) => {
      const st = progress.topicStats?.[a.id];
      if (!st || !st.done) return null;
      return {
        ...a,
        done: st.done,
        correct: st.correct,
        pct: Math.round((st.correct / st.done) * 100)
      };
    })
      .filter(Boolean)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 5);

    return {
      totalAssuntos,
      concluidos,
      pctEdital,
      feitas,
      acertos,
      erros,
      pctAcertos,
      pctErros,
      hojeQuestoes,
      revisoesPendentesHoje,
      porDisciplina,
      semana,
      assuntosFracos
    };
  }, [progress]);

  const dm = Boolean(progress.darkMode);
  const pageCls = dm ? 'bg-black text-white' : 'bg-white text-black';
  const cardCls = dm ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-black';
  const mutedCls = dm ? 'text-zinc-400' : 'text-zinc-600';

  return (
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-200 ${pageCls}`}>
      {toastMsg && (
        <div className="fixed top-4 right-4 z-50 bg-orange-500 text-white px-4 py-3 rounded-2xl shadow-xl font-bold text-xs sm:text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* SIDEBAR DESKTOP */}
      <aside
        className={`hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r z-30 ${
          dm ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-black'
        }`}
      >
        <div className="p-5 flex items-center gap-3 border-b border-inherit">
          <div className="w-10 h-10 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-sm">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-base leading-tight">GM IMPERATRIZ</h1>
            <span className="text-xs font-bold text-orange-500">Banca FSADU</span>
          </div>
        </div>

        <div className="px-4 pt-4">
          <div className={`px-3 py-2 rounded-xl text-xs font-extrabold flex items-center justify-between border ${
            dm ? 'bg-orange-500/15 text-orange-400 border-orange-500/40' : 'bg-orange-50 text-orange-700 border-orange-300'
          }`}>
            <span>75 assuntos cadastrados</span>
            <CheckCircle2 className="w-4 h-4 text-orange-500" />
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'edital', label: 'Edital (75 Assuntos)', icon: BookOpen },
            { id: 'erros', label: 'Caderno de Erros', icon: AlertCircle, badge: (progress.errorNotebook || []).filter(e => !e.reviewed).length },
            { id: 'revisoes', label: 'Revisões (1/7/15/30d)', icon: Calendar, badge: metrics.revisoesPendentesHoje.length },
            { id: 'simulados', label: 'Simulados', icon: Trophy },
            { id: 'config', label: 'Configurações', icon: Settings }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-bold transition ${
                  active
                    ? 'bg-orange-500 text-white'
                    : dm
                    ? 'text-zinc-300 hover:bg-zinc-900'
                    : 'text-zinc-700 hover:bg-orange-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                    active ? 'bg-white text-orange-600' : 'bg-orange-500 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen pb-20 md:pb-8">
        {/* HEADER SUPERIOR */}
        <header
          className={`sticky top-0 z-20 px-4 py-3 border-b flex items-center justify-between gap-2 ${
            dm ? 'bg-black/95 border-zinc-800 text-white' : 'bg-white/95 border-zinc-200 text-black'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="md:hidden w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm sm:text-base truncate">
                  GM Imperatriz-MA • FSADU
                </span>
                <span className="px-2 py-0.5 rounded-lg text-[11px] font-extrabold bg-orange-500 text-white shrink-0">
                  75 assuntos cadastrados
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            
             <div
  className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-extrabold ${
    dm ? 'bg-zinc-950 border-zinc-800 text-orange-400' : 'bg-white border-zinc-300 text-orange-600'
  }`}
>
  <span>
    {progress.examDate
      ? `Faltam ${Math.max(0, Math.ceil((new Date(progress.examDate + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000))} dias`
      : 'Sem data da prova'}
  </span>
</div>

            <div
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold border ${
                dm ? 'bg-zinc-950 border-zinc-800 text-orange-400' : 'bg-orange-50 border-orange-200 text-orange-600'
              }`}
            >
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
              <span>{progress.streak?.count || 0}d</span>
            </div>

            <button
              type="button"
              onClick={() => setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
              aria-label="Alternar modo escuro e claro"
              className={`p-2 rounded-xl border transition ${
                dm
                  ? 'bg-zinc-950 border-zinc-800 text-orange-400 hover:border-orange-500'
                  : 'bg-white border-zinc-300 text-black hover:border-orange-500'
              }`}
            >
              {dm ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-orange-500" />}
            </button>
          </div>
        </header>

        {/* CONTEÚDO DAS TELAS */}
        <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6">
          {/* ================================================================
              TELA 1: DASHBOARD DE DESEMPENHO
             ================================================================ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="p-5 sm:p-6 rounded-3xl bg-orange-500 text-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-orange-100">
                      Guarda Municipal de Imperatriz-MA • Banca FSADU
                    </p>
                    <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
                      Painel de Controle de Estudos
                    </h2>
                    <p className="text-sm text-orange-50 mt-1">
                      Assuntos estudados/concluídos: <strong>{metrics.concluidos}/{metrics.totalAssuntos}</strong> ({metrics.pctEdital}% do edital)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('edital')}
                    className="px-5 py-3 rounded-2xl bg-white text-orange-600 font-extrabold text-sm hover:bg-orange-50 transition self-start sm:self-center"
                  >
                    Abrir Edital (75) →
                  </button>
                </div>

                <div className="mt-5 pt-4 border-t border-white/25">
                  <div className="flex justify-between text-xs font-extrabold mb-1.5">
                    <span>Meta Diária de Questões</span>
                    <span>{metrics.hojeQuestoes} / {progress.dailyGoal || 30} questões hoje</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-black/25 overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.round((metrics.hojeQuestoes / (progress.dailyGoal || 30)) * 100))}%`
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className={`p-4 rounded-2xl border ${cardCls}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${mutedCls}`}>Edital Concluído</span>
                    <BookOpen className="w-4 h-4 text-orange-500" />
                  </div>
                  <p className="text-2xl font-extrabold mt-2">{metrics.pctEdital}%</p>
                  <p className="text-xs font-bold mt-1 text-orange-500">
                    {metrics.concluidos}/75 assuntos
                  </p>
                </div>

                <div className={`p-4 rounded-2xl border ${cardCls}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${mutedCls}`}>Questões Feitas</span>
                    <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  </div>
                  <p className="text-2xl font-extrabold mt-2">{metrics.feitas}</p>
                  <p className="text-xs font-bold mt-1">
                    <span className="text-emerald-500">{metrics.pctAcertos}% acertos</span> •{' '}
                    <span className="text-rose-500">{metrics.pctErros}% erros</span>
                  </p>
                </div>

                

                <div className={`p-4 rounded-2xl border ${cardCls}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${mutedCls}`}>Sequência (Streak)</span>
                    <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                  </div>
                  <p className="text-2xl font-extrabold mt-2">{progress.streak?.count || 0} dias</p>
                  <p className={`text-xs mt-1 ${mutedCls}`}>Revisões hoje: {metrics.revisoesPendentesHoje.length}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className={`p-5 rounded-3xl border flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-extrabold text-base flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-orange-500" />
                        Revisões Pendentes Hoje
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-orange-500 text-white">
                        {metrics.revisoesPendentesHoje.length}
                      </span>
                    </div>

                    {metrics.revisoesPendentesHoje.length === 0 ? (
                      <p className={`text-xs p-4 rounded-2xl border ${mutedCls} ${dm ? 'bg-black border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
                        Nenhuma revisão pendente para hoje. Conclua aulas para agendar revisões em 1, 7, 15 e 30 dias.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {metrics.revisoesPendentesHoje.slice(0, 4).map((rev) => {
                          const ass = EDITAL_ASSUNTOS.find((a) => a.id === rev.assuntoId);
                          return (
                            <div
                              key={rev.id}
                              className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                                dm ? 'bg-black border-zinc-800' : 'bg-orange-50/60 border-orange-200'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="text-[10px] font-extrabold text-orange-500 uppercase">
                                  {rev.stage}
                                </span>
                                <p className="text-xs font-bold truncate">{ass?.titulo || rev.assuntoId}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => openAssunto(rev.assuntoId, 'teoria')}
                                className="px-2.5 py-1.5 rounded-lg bg-orange-500 text-white text-xs font-bold shrink-0"
                              >
                                Revisar
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('revisoes')}
                    className="mt-4 w-full py-2.5 rounded-xl border border-orange-500 text-orange-500 font-extrabold text-xs hover:bg-orange-500 hover:text-white transition"
                  >
                    Ver Todas as Revisões
                  </button>
                </div>

                <div className={`p-5 rounded-3xl border lg:col-span-2 ${cardCls}`}>
                  <h3 className="font-extrabold text-base flex items-center gap-2 mb-4">
                    <Layers className="w-5 h-5 text-orange-500" />
                    Gráfico por Disciplina
                  </h3>
                  <div className="space-y-4">
                    {metrics.porDisciplina.map((disc) => (
                      <div key={disc.id}>
                        <div className="flex flex-wrap justify-between text-xs font-bold mb-1.5 gap-1">
                          <span>
                            {disc.id}. {disc.nome}{' '}
                            <span className={mutedCls}>({disc.concluidos}/{disc.total})</span>
                          </span>
                          <span className="text-orange-500">
                            {disc.pctProgresso}% edital • {disc.pctAcerto}% acertos ({disc.questoesFeitas}q) • {formatSeconds(progress.theorySecondsByDisciplina?.[disc.id] || 0)} estudadas
                          </span>
                        </div>
                        <div className={`w-full h-3 rounded-full overflow-hidden ${dm ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
                          <div
                            className="h-full bg-orange-500 rounded-full transition-all duration-300"
                            style={{ width: `${disc.pctProgresso}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className={`p-5 rounded-3xl border ${cardCls}`}>
                  <h3 className="font-extrabold text-base flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                    Evolução Semanal (Questões)
                  </h3>
                  <div className="flex items-end justify-between gap-2 h-36 pt-5 px-1">
                    {metrics.semana.map((day) => {
                      const maxQ = Math.max(10, ...metrics.semana.map((d) => d.questions));
                      const hPct = Math.round((day.questions / maxQ) * 100);
                      return (
                        <div key={day.date} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <span className="text-[11px] font-extrabold text-orange-500">
                            {day.questions > 0 ? day.questions : ''}
                          </span>
                          <div
                            className={`w-full max-w-[32px] rounded-t-lg transition-all ${
                              day.questions > 0 ? 'bg-orange-500' : dm ? 'bg-zinc-800' : 'bg-zinc-200'
                            }`}
                            style={{ height: `${Math.max(8, hPct)}%` }}
                          />
                          <span className={`text-[11px] font-bold ${mutedCls}`}>{day.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className={`p-5 rounded-3xl border ${cardCls}`}>
                  <h3 className="font-extrabold text-base flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-orange-500" />
                    Assuntos Mais Fracos
                  </h3>
                  {metrics.assuntosFracos.length === 0 ? (
                    <p className={`text-xs p-5 rounded-2xl border ${mutedCls} ${dm ? 'bg-black border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
                      Resolva questões nos assuntos para listar aqui os tópicos com menor aproveitamento.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {metrics.assuntosFracos.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => openAssunto(item.id, 'teoria')}
                          className={`p-3 rounded-2xl border flex items-center justify-between gap-2 cursor-pointer hover:border-orange-500 transition ${
                            dm ? 'bg-black border-zinc-800' : 'bg-zinc-50 border-zinc-200'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{item.titulo}</p>
                            <p className={`text-[11px] ${mutedCls}`}>{item.correct}/{item.done} acertos</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-xl text-xs font-extrabold bg-orange-500/15 text-orange-500 shrink-0">
                            {item.pct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TELA 2: EDITAL / 75 ASSUNTOS
             ================================================================ */}
          {activeTab === 'edital' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-extrabold">Edital Completo • 75 assuntos cadastrados</h2>
                <p className={`text-xs ${mutedCls}`}>
                  
                </p>
              </div>

              <div className={`p-4 rounded-2xl border space-y-3 ${cardCls}`}>
                <div className="relative">
                  <Search className={`w-4 h-4 absolute left-3.5 top-3.5 ${mutedCls}`} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por número (ex: 4.30) ou nome do assunto..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border outline-none ${
                      dm ? 'bg-black border-zinc-800 text-white focus:border-orange-500' : 'bg-white border-zinc-300 text-black focus:border-orange-500'
                    }`}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'todos', label: 'Todos' },
                    { id: 'nao_iniciado', label: 'Não iniciado' },
                    { id: 'estudando', label: 'Estudando' },
                    { id: 'concluido', label: 'Concluído' },
                    { id: 'revisar', label: 'Revisar' }
                  ].map((st) => (
                    <button
                      type="button"
                      key={st.id}
                      onClick={() => setStatusFilter(st.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        statusFilter === st.id
                          ? 'bg-orange-500 text-white'
                          : dm
                          ? 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-orange-100'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDisciplinaFilter('todas')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      selectedDisciplinaFilter === 'todas'
                        ? 'border-orange-500 bg-orange-500 text-white'
                        : dm
                        ? 'border-zinc-800 text-zinc-300'
                        : 'border-zinc-300 text-zinc-700'
                    }`}
                  >
                    Todas (75)
                  </button>
                  {DISCIPLINAS.map((d) => (
                    <button
                      type="button"
                      key={d.id}
                      onClick={() => setSelectedDisciplinaFilter(d.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                        selectedDisciplinaFilter === d.id
                          ? 'border-orange-500 bg-orange-500 text-white'
                          : dm
                          ? 'border-zinc-800 text-zinc-300'
                          : 'border-zinc-300 text-zinc-700'
                      }`}
                    >
                      {d.id}. {d.nome} ({d.total})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                {DISCIPLINAS.filter(
                  (d) => selectedDisciplinaFilter === 'todas' || selectedDisciplinaFilter === d.id
                ).map((disc) => {
                  const itens = EDITAL_ASSUNTOS.filter((a) => {
                    if (a.disciplinaId !== disc.id) return false;
                    const st = progress.topicStatus[a.id] || 'nao_iniciado';
                    if (statusFilter !== 'todos' && st !== statusFilter) return false;
                    if (searchQuery.trim() !== '') {
                      const q = searchQuery.toLowerCase();
                      return a.titulo.toLowerCase().includes(q) || a.id.toLowerCase().includes(q);
                    }
                    return true;
                  });
                  if (itens.length === 0) return null;

                  const discMetric = metrics.porDisciplina.find((x) => x.id === disc.id);

                  return (
                    <details key={disc.id} className={`group rounded-3xl border overflow-hidden ${cardCls}`}>
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden"><div className={`p-4 sm:p-5 border-b ${dm ? 'bg-zinc-900 border-zinc-800' : 'bg-orange-50/50 border-zinc-200'}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase text-orange-500">
                              {disc.parte}
                            </span>
                            <h3 className="font-extrabold text-base sm:text-lg">
                              {disc.id}. {disc.nome} ({disc.total})
                            </h3>
                          </div>
                          <span className="text-xs font-extrabold text-orange-500">
                            {discMetric?.concluidos || 0}/{disc.total} concluídos ({discMetric?.pctProgresso || 0}%) <span className="inline-block text-base transition-transform group-open:rotate-90">▶</span>
                          </span>
                        </div>
                        <div className={`mt-2.5 w-full h-2 rounded-full overflow-hidden ${dm ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
                          <div
                            className="h-full bg-orange-500 transition-all"
                            style={{ width: `${discMetric?.pctProgresso || 0}%` }}
                          />
                        </div>
                      </div>

                      </summary><div className="divide-y divide-inherit">
                        {itens.map((assunto) => {
                          const st = progress.topicStatus[assunto.id] || 'nao_iniciado';
                          const statusLabel = {
                            nao_iniciado: 'Não iniciado',
                            estudando: 'Estudando',
                            concluido: 'Concluído',
                            revisar: 'Revisar'
                          }[st];

                          return (
                            <div
                              key={assunto.id}
                              onClick={() => openAssunto(assunto.id, 'teoria')}
                              className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition ${
                                dm ? 'hover:bg-zinc-900' : 'hover:bg-orange-50/40'
                              }`}
                            >
                              <div className="space-y-1 flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="px-2 py-0.5 rounded-lg text-[11px] font-extrabold bg-orange-500/15 text-orange-500">
                                    {statusLabel}
                                  </span>
                                  {cache.theory[assunto.id] && (
                                    <span className={`text-[11px] font-bold ${mutedCls}`}>• Teoria salva</span>
                                  )}
                                  {cache.fsadu[assunto.id] && (
                                    <span className={`text-[11px] font-bold ${mutedCls}`}>• 30q FSADU salvas</span>
                                  )}
                                </div>
                                <p className="font-bold text-sm">{assunto.titulo}</p>
                              </div>

                              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openAssunto(assunto.id, 'teoria');
                                  }}
                                  className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold"
                                >
                                  TEORIA
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openAssunto(assunto.id, 'fsadu');
                                  }}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                                    dm ? 'border-zinc-700 hover:border-orange-500' : 'border-zinc-300 hover:border-orange-500'
                                  }`}
                                >
                                  12 questões FSADU - DIFÍCIL
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </details>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              TELA 3: PÁGINA DO ASSUNTO (TEORIA + 25 FIXAÇÃO | 30 FSADU DIFÍCIL)
             ================================================================ */}
          {activeTab === 'assunto' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('edital')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border ${cardCls}`}
                >
                  <ArrowLeft className="w-4 h-4 text-orange-500" />
                  Voltar ao Edital
                </button>

                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${mutedCls}`}>Status:</span>
                  <select
                    value={progress.topicStatus[currentAssunto.id] || 'nao_iniciado'}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        topicStatus: { ...prev.topicStatus, [currentAssunto.id]: e.target.value }
                      }))
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border outline-none ${
                      dm ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-300 text-black'
                    }`}
                  >
                    <option value="nao_iniciado">Não iniciado</option>
                    <option value="estudando">Estudando</option>
                    <option value="concluido">Concluído</option>
                    <option value="revisar">Revisar</option>
                  </select>
                </div>
              </div>

              <div className={`p-5 rounded-3xl border ${cardCls}`}>
                <span className="text-[11px] font-extrabold uppercase text-orange-500">
                  {currentAssunto.parte} • {currentAssunto.disciplina}
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold mt-1">
                  {currentAssunto.titulo}
                </h2>

                {/* 2 BOTÕES LADO A LADO NO TOPO */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setAssuntoMode('teoria');
                      if (!cache.theory[currentAssunto.id]) {
                        fetchTheory(currentAssunto.id, false);
                      }
                    }}
                    className={`py-3.5 px-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition ${
                      assuntoMode === 'teoria'
                        ? 'bg-orange-500 text-white'
                        : dm
                        ? 'bg-zinc-900 text-zinc-200 border border-zinc-800'
                        : 'bg-zinc-100 text-zinc-800 border border-zinc-200'
                    }`}
                  >
                    <BookOpen className="w-5 h-5" />
                    TEORIA
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAssuntoMode('fsadu');
                      if (!cache.fsadu[currentAssunto.id]) {
                        fetchFsadu(currentAssunto.id, false);
                      } else if (!simuladoActive && !simuladoFinishedResult) {
                        startFsaduSession();
                      }
                    }}
                    className={`py-3.5 px-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition ${
                      assuntoMode === 'fsadu'
                        ? 'bg-orange-500 text-white'
                        : dm
                        ? 'bg-zinc-900 text-zinc-200 border border-zinc-800'
                        : 'bg-zinc-100 text-zinc-800 border border-zinc-200'
                    }`}
                  >
                    <Trophy className="w-5 h-5" />
                    12 questões FSADU - DIFÍCIL
                  </button>
                </div>
              </div>

              {/* MODO TEORIA + EXERCÍCIO PRÁTICO + 25 QUESTÕES MÉDIAS DE FIXAÇÃO */}
              {assuntoMode === 'teoria' && (
                <div className="space-y-6">
                  {loadingTheory && (
                    <div className={`p-10 rounded-3xl border text-center space-y-3 ${cardCls}`}>
                      <RefreshCw className="w-10 h-10 text-orange-500 mx-auto animate-spin" />
                      <p className="font-extrabold text-sm">
                        {loadingTheoryStep || 'Gerando teoria e 25 questões de fixação...'}
                      </p>
                      <p className={`text-xs ${mutedCls}`}>Modelo: gemini-3.5-flash (limite de 4 minutos)</p>
                    </div>
                  )}

                  {errorTheory && !loadingTheory && (
                    <div className={`p-7 rounded-3xl border text-center space-y-4 ${cardCls}`}>
                      <AlertCircle className="w-11 h-11 text-rose-500 mx-auto" />
                      <p className="font-extrabold text-sm">Falha ao gerar teoria</p>
                      <p className="text-xs text-rose-500 break-words max-w-xl mx-auto">{errorTheory}</p>

                      {!apiKey && (
                        <div className="max-w-md mx-auto flex gap-2">
                          <input
                            type="password"
                            value={apiKeyDraft}
                            onChange={(e) => setApiKeyDraft(e.target.value)}
                            placeholder="Cole sua GEMINI_API_KEY aqui"
                            className={`flex-1 px-3 py-2 rounded-xl text-xs border outline-none ${
                              dm ? 'bg-black border-zinc-700 text-white' : 'bg-white border-zinc-300 text-black'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              handleSaveApiKey(apiKeyDraft);
                              fetchTheory(currentAssunto.id, true);
                            }}
                            className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-extrabold"
                          >
                            Salvar e Tentar
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => fetchTheory(currentAssunto.id, true)}
                        className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs"
                      >
                        Tentar novamente
                      </button>
                    </div>
                  )}

                  {!loadingTheory && !errorTheory && cache.theory[currentAssunto.id] && (() => {
                    const th = cache.theory[currentAssunto.id] || {};
                    const fixacaoList = Array.isArray(th.questoesFixacao) ? th.questoesFixacao : [];
                    const galhos = Array.isArray(th.mapaMental?.galhos) ? th.mapaMental.galhos : [];
                    const blocos = Array.isArray(th.blocosExplicacao) ? th.blocosExplicacao : [];
                    const etapasFluxo = Array.isArray(th.fluxogramaSimples?.etapas) ? th.fluxogramaSimples.etapas : [];
                    const pegadinhasNovas = Array.isArray(th.pegadinhasAlertas) ? th.pegadinhasAlertas : [];
                    const pegadinhasAntigas = Array.isArray(th.pegadinhasBanca) ? th.pegadinhasBanca : [];
                    const cartoesResumo = Array.isArray(th.resumoCartoes) ? th.resumoCartoes : [];
                    const completeTrechoList = Array.isArray(th.exercicioCompleteTrecho) ? th.exercicioCompleteTrecho : [];

                    return (
                      <div className="space-y-6">
                        <AudioTheoryPlayer
                          theoryData={th}
                          assuntoTitulo={currentAssunto.titulo}
                          darkMode={dm}
                        />

                        <div className={`p-5 sm:p-7 rounded-3xl border space-y-7 leading-relaxed ${cardCls}`}>
                          {/* 1. TÍTULO COM EMOJI + FRASE SIMPLES DO QUE É O ASSUNTO */}
                          <section className="space-y-3">
                            <h3 className="text-lg sm:text-xl font-extrabold text-orange-500">
                              {th.tituloComEmoji || `🎯 ${currentAssunto.titulo}`}
                            </h3>
                            {(th.fraseSimples || th.oQueFsaduCobra) && (
                              <div
                                className={`p-4 rounded-2xl border-l-4 border-orange-500 ${
                                  dm ? 'bg-black text-zinc-100' : 'bg-orange-50/70 text-zinc-900'
                                }`}
                              >
                                <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-500 block mb-1">
                                  🎯 Em 1 frase simples
                                </span>
                                <p className="text-sm sm:text-base font-bold">
                                  {th.fraseSimples || th.oQueFsaduCobra}
                                </p>
                              </div>
                            )}
                          </section>

                          {/* 2. MAPA MENTAL EM CAIXAS HTML/CSS */}
                          {th.mapaMental && galhos.length > 0 && (
                            <section className="space-y-3 pt-5 border-t border-inherit">
                              <h3 className="text-base font-extrabold text-orange-500">
                                🧠 Mapa Mental Visual
                              </h3>
                              <div
                                className={`p-4 sm:p-6 rounded-2xl border ${
                                  dm ? 'bg-black border-zinc-800' : 'bg-zinc-50 border-zinc-200'
                                }`}
                              >
                                <div className="flex flex-col items-center">
                                  <div className="px-5 py-3 rounded-2xl bg-orange-500 text-white font-extrabold text-sm text-center shadow-sm max-w-md">
                                    {th.mapaMental.centro || currentAssunto.titulo}
                                  </div>
                                  <div className="w-0.5 h-5 bg-orange-500" />
                                  <div className="w-4/5 h-0.5 bg-orange-500/50 hidden sm:block" />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                                  {galhos.map((galho, gIdx) => (
                                    <div
                                      key={gIdx}
                                      className={`p-3.5 rounded-2xl border relative ${
                                        dm
                                          ? 'bg-zinc-950 border-orange-500/40'
                                          : 'bg-white border-orange-300'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                                          {gIdx + 1}
                                        </span>
                                        <h4 className="font-extrabold text-xs sm:text-sm text-orange-500">
                                          {galho?.titulo}
                                        </h4>
                                      </div>
                                      <p className={`text-xs leading-relaxed ${mutedCls}`}>
                                        {galho?.detalhe}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </section>
                          )}

                          {/* 3. EXPLICAÇÃO EM BLOCOS CURTOS COM EMOJI E EXEMPLO DA GUARDA DE IMPERATRIZ */}
                          {blocos.length > 0 ? (
                            <section className="space-y-3 pt-5 border-t border-inherit">
                              <h3 className="text-base font-extrabold text-orange-500">
                                📚 Explicação Passo a Passo
                              </h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                {blocos.map((bloco, bIdx) => (
                                  <div
                                    key={bIdx}
                                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                                      dm ? 'bg-black border-zinc-800' : 'bg-white border-zinc-200'
                                    }`}
                                  >
                                    <div className="space-y-1.5">
                                      <h4 className="font-extrabold text-sm flex items-center gap-2">
                                        <span className="text-base">{bloco?.emoji || '📌'}</span>
                                        <span>{bloco?.titulo}</span>
                                      </h4>
                                      <p className="text-xs sm:text-sm leading-relaxed">
                                        {bloco?.explicacaoCurta}
                                      </p>
                                    </div>
                                    {bloco?.exemploGuarda && (
                                      <div
                                        className={`p-3 rounded-xl text-xs border ${
                                          dm
                                            ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                                            : 'bg-orange-50/70 border-orange-200 text-zinc-800'
                                        }`}
                                      >
                                        <span className="font-extrabold text-orange-500 block mb-0.5">
                                          🛡️ Exemplo na GM de Imperatriz:
                                        </span>
                                        <span>{bloco.exemploGuarda}</span>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </section>
                          ) : (
                            (th.conceitoPassoAPasso || th.exemplosPraticos) && (
                              <section className="space-y-4 pt-5 border-t border-inherit">
                                {th.conceitoPassoAPasso && (
                                  <div className="space-y-1.5">
                                    <h3 className="text-base font-extrabold text-orange-500">
                                      📚 Explicação Passo a Passo
                                    </h3>
                                    <p className="text-sm whitespace-pre-line">{th.conceitoPassoAPasso}</p>
                                  </div>
                                )}
                                {th.exemplosPraticos && (
                                  <div
                                    className={`p-4 rounded-2xl border text-sm ${
                                      dm ? 'bg-black border-zinc-800' : 'bg-orange-50/60 border-orange-200'
                                    }`}
                                  >
                                    <span className="font-extrabold text-orange-500 block mb-1">
                                      🛡️ Exemplos Práticos (GM Imperatriz)
                                    </span>
                                    <p className="whitespace-pre-line">{th.exemplosPraticos}</p>
                                  </div>
                                )}
                              </section>
                            )
                          )}

                          {th.baseLegal && (
                            <section
                              className={`p-4 rounded-2xl border ${
                                dm ? 'bg-black border-zinc-800' : 'bg-zinc-50 border-zinc-200'
                              }`}
                            >
                              <h3 className="text-xs font-extrabold uppercase tracking-wider text-orange-500 mb-1">
                                ⚖️ Base Legal
                              </h3>
                              <p className="text-xs sm:text-sm whitespace-pre-line">{th.baseLegal}</p>
                            </section>
                          )}

                          {/* 4. TABELA OU FLUXOGRAMA SIMPLES QUANDO COUBER */}
                          {th.tabelaComparativa &&
                            Array.isArray(th.tabelaComparativa.linhas) &&
                            th.tabelaComparativa.linhas.length > 0 && (
                              <section className="space-y-2.5 pt-5 border-t border-inherit">
                                <h3 className="text-base font-extrabold text-orange-500">
                                  📊 {th.tabelaComparativa.titulo || 'Tabela Comparativa'}
                                </h3>
                                <div className="overflow-x-auto rounded-2xl border border-inherit">
                                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                    <thead>
                                      <tr className="bg-orange-500 text-white">
                                        {(th.tabelaComparativa.colunas || []).map((col, i) => (
                                          <th key={i} className="p-3 font-extrabold">
                                            {col}
                                          </th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-inherit">
                                      {th.tabelaComparativa.linhas.map((row, rIdx) => (
                                        <tr key={rIdx}>
                                          {(Array.isArray(row) ? row : []).map((cell, cIdx) => (
                                            <td key={cIdx} className="p-3 align-top">
                                              {cell}
                                            </td>
                                          ))}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </section>
                            )}

                          {etapasFluxo.length > 0 && (
                            <section className="space-y-2.5 pt-5 border-t border-inherit">
                              <h3 className="text-base font-extrabold text-orange-500">
                                🔄 {th.fluxogramaSimples?.titulo || 'Fluxograma Passo a Passo'}
                              </h3>
                              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2">
                                {etapasFluxo.map((etapa, eIdx) => (
                                  <React.Fragment key={eIdx}>
                                    <div
                                      className={`flex-1 min-w-[140px] p-3 rounded-2xl border text-xs font-bold ${
                                        dm
                                          ? 'bg-black border-orange-500/40 text-white'
                                          : 'bg-orange-50/70 border-orange-300 text-black'
                                      }`}
                                    >
                                      <span className="text-orange-500 font-extrabold mr-1.5">
                                        {eIdx + 1}.
                                      </span>
                                      {etapa}
                                    </div>
                                    {eIdx < etapasFluxo.length - 1 && (
                                      <span className="text-orange-500 font-extrabold text-center text-sm">
                                        →
                                      </span>
                                    )}
                                  </React.Fragment>
                                ))}
                              </div>
                            </section>
                          )}

                          {/* 5. PEGADINHAS EM CARTÃO DE ALERTA */}
                          {(pegadinhasNovas.length > 0 || pegadinhasAntigas.length > 0) && (
                            <section className="space-y-3 pt-5 border-t border-inherit">
                              <h3 className="text-base font-extrabold text-orange-500">
                                🚨 Pegadinhas da Banca FSADU
                              </h3>

                              {pegadinhasNovas.length > 0 ? (
                                <div className="space-y-2.5">
                                  {pegadinhasNovas.map((peg, pIdx) => (
                                    <div
                                      key={pIdx}
                                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded-2xl border border-orange-500/40 bg-orange-500/5"
                                    >
                                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs">
                                        <span className="font-extrabold text-rose-500 block mb-0.5">
                                          ❌ O erro que elimina:
                                        </span>
                                        <span>{peg?.errado}</span>
                                      </div>
                                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
                                        <span className="font-extrabold text-emerald-500 block mb-0.5">
                                          ✅ Como marcar certo:
                                        </span>
                                        <span>{peg?.certo}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  {pegadinhasAntigas.map((p, i) => (
                                    <div
                                      key={i}
                                      className="p-3.5 rounded-2xl border border-orange-500/40 bg-orange-500/10 text-xs sm:text-sm"
                                    >
                                      ⚠️ {p}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </section>
                          )}

                          {/* 6. RESUMO DE 5 MINUTOS EM CARTÕES */}
                          {(cartoesResumo.length > 0 || th.resumo5Minutos) && (
                            <section className="space-y-3 pt-5 border-t border-inherit">
                              <h3 className="text-base font-extrabold text-orange-500">
                                🗂️ Resumo de 5 Minutos
                              </h3>

                              {cartoesResumo.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                  {cartoesResumo.map((card, cIdx) => (
                                    <div
                                      key={cIdx}
                                      className={`p-4 rounded-2xl border ${
                                        dm
                                          ? 'bg-black border-orange-500/30'
                                          : 'bg-orange-50/70 border-orange-200'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2 mb-1.5">
                                        <span className="px-2 py-0.5 rounded-lg bg-orange-500 text-white text-[11px] font-extrabold">
                                          #{cIdx + 1}
                                        </span>
                                        <h4 className="font-extrabold text-xs sm:text-sm">
                                          {card?.titulo}
                                        </h4>
                                      </div>
                                      <p className={`text-xs leading-relaxed ${mutedCls}`}>
                                        {card?.texto}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div
                                  className={`p-4 rounded-2xl border ${
                                    dm ? 'bg-black border-orange-500/30' : 'bg-orange-50 border-orange-200'
                                  }`}
                                >
                                  <p className="text-sm whitespace-pre-line">{th.resumo5Minutos}</p>
                                </div>
                              )}
                            </section>
                          )}

                          <div className="pt-4 border-t border-inherit flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={handleCompleteTheory}
                              className="px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm flex items-center gap-2"
                            >
                              <CheckCircle2 className="w-5 h-5" />
                              Marcar teoria como concluída
                            </button>

                            <button
                              type="button"
                              onClick={() => fetchTheory(currentAssunto.id, true)}
                              className={`px-4 py-2.5 rounded-2xl text-xs font-bold border flex items-center gap-1.5 ${cardCls}`}
                            >
                              <RefreshCw className="w-4 h-4 text-orange-500" />
                              Regerar aula
                            </button>
                          </div>
                        </div>

                        {/* EXERCÍCIO PRÁTICO INTERATIVO: 🎮 COMPLETE O TRECHO (APÓS RESUMO E ANTES DAS 25 QUESTÕES) */}
                        {completeTrechoList.length > 0 && (
                          <CompleteTrechoExercise
                            items={completeTrechoList}
                            assunto={currentAssunto}
                            savedResult={progress.practicalResults?.[currentAssunto.id]}
                            onSelectWord={handlePracticalSelectWord}
                            onRetryItem={handlePracticalRetryItem}
                            darkMode={dm}
                          />
                        )}

                        {/* 25 QUESTÕES DE FIXAÇÃO (NÍVEL MÉDIO) ABAIXO DA TEORIA */}
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <h3 className="text-lg font-extrabold flex items-center gap-2">
                                <ListChecks className="w-5 h-5 text-orange-500" />
                                25 Questões de Fixação (Nível Médio)
                              </h3>
                              <p className={`text-xs ${mutedCls}`}>
                                Apenas do conteúdo da teoria acima • Alternativas A–E • Gabarito comentado escondido até responder ou abrir.
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => setRevealAllFixacao((v) => !v)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${cardCls}`}
                            >
                              {revealAllFixacao ? <EyeOff className="w-4 h-4 text-orange-500" /> : <Eye className="w-4 h-4 text-orange-500" />}
                              {revealAllFixacao ? 'Esconder gabaritos' : 'Ver gabaritos'}
                            </button>
                          </div>

                          {fixacaoList.map((q, qIdx) => {
                            const userChoice = fixacaoAnswers[qIdx];
                            const answered = userChoice !== undefined;
                            const showGab = revealAllFixacao || Boolean(fixacaoShowGabarito[qIdx]);
                            const letras = ['A', 'B', 'C', 'D', 'E'];

                            return (
                              <div key={qIdx} className={`p-5 rounded-3xl border space-y-3.5 ${cardCls}`}>
                                <div className="flex items-start gap-2.5">
                                  <span className="px-2.5 py-1 rounded-xl bg-orange-500 text-white text-xs font-extrabold shrink-0">
                                    {q.numero || qIdx + 1}
                                  </span>
                                  <p className="text-sm font-bold leading-relaxed">{q.enunciado}</p>
                                </div>

                                <div className="space-y-2">
                                  {(q.alternativas || []).map((alt, optIdx) => {
                                    const isSel = userChoice === optIdx;
                                    const isRight = q.corretaIndex === optIdx;

                                    let cls = dm
                                      ? 'bg-black border-zinc-800 hover:border-orange-500'
                                      : 'bg-white border-zinc-200 hover:border-orange-500';

                                    if (answered || showGab) {
                                      if (isRight) {
                                        cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-500 font-bold';
                                      } else if (isSel && !isRight) {
                                        cls = 'bg-rose-500/15 border-rose-500 text-rose-500 font-bold';
                                      }
                                    }

                                    return (
                                      <button
                                        type="button"
                                        key={optIdx}
                                        onClick={() => handleAnswerFixacao(qIdx, optIdx, q)}
                                        className={`w-full text-left p-3 rounded-2xl border text-xs sm:text-sm flex items-start gap-2.5 transition ${cls}`}
                                      >
                                        <span className="font-extrabold shrink-0">{letras[optIdx]})</span>
                                        <span>{String(alt || '').replace(/^[A-E]\)\s*/i, '')}</span>
                                      </button>
                                    );
                                  })}
                                </div>

                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setFixacaoShowGabarito((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }))
                                    }
                                    className="text-xs font-extrabold text-orange-500 hover:underline"
                                  >
                                    {showGab ? 'Ocultar gabarito comentado' : 'Ver gabarito comentado'}
                                  </button>
                                </div>

                                {showGab && (
                                  <div className={`p-4 rounded-2xl border text-xs space-y-1.5 ${dm ? 'bg-black border-zinc-800' : 'bg-orange-50/40 border-orange-200'}`}>
                                    <p className="font-extrabold text-emerald-500">
                                      Correta: {letras[q.corretaIndex]} — {q.explicacaoCorreta}
                                    </p>
                                    {(q.explicacaoErradas || []).map((errDesc, idxE) => (
                                      <p key={idxE} className={mutedCls}>
                                        • {errDesc}
                                      </p>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* MODO 12 questões FSADU - DIFÍCIL */}
              {assuntoMode === 'fsadu' && (
                <div className="space-y-5">
                  {loadingFsadu && (
                    <div className={`p-10 rounded-3xl border text-center space-y-3 ${cardCls}`}>
                      <RefreshCw className="w-10 h-10 text-orange-500 mx-auto animate-spin" />
                      <p className="font-extrabold text-sm">
                        {loadingFsaduStep || 'Gerando 12 questões FSADU nível difícil...'}
                      </p>
                      <p className={`text-xs ${mutedCls}`}>Modelo: gemini-3.5-flash (limite de 4 minutos)</p>
                    </div>
                  )}

                  {errorFsadu && !loadingFsadu && (
                    <div className={`p-7 rounded-3xl border text-center space-y-4 ${cardCls}`}>
                      <AlertCircle className="w-11 h-11 text-rose-500 mx-auto" />
                      <p className="font-extrabold text-sm">Falha ao gerar 12 questões FSADU</p>
                      <p className="text-xs text-rose-500 break-words max-w-xl mx-auto">{errorFsadu}</p>

                      {!apiKey && (
                        <div className="max-w-md mx-auto flex gap-2">
                          <input
                            type="password"
                            value={apiKeyDraft}
                            onChange={(e) => setApiKeyDraft(e.target.value)}
                            placeholder="Cole sua GEMINI_API_KEY aqui"
                            className={`flex-1 px-3 py-2 rounded-xl text-xs border outline-none ${
                              dm ? 'bg-black border-zinc-700 text-white' : 'bg-white border-zinc-300 text-black'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              handleSaveApiKey(apiKeyDraft);
                              fetchFsadu(currentAssunto.id, true);
                            }}
                            className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-extrabold"
                          >
                            Salvar e Tentar
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => fetchFsadu(currentAssunto.id, true)}
                        className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs"
                      >
                        Tentar novamente
                      </button>
                    </div>
                  )}

                  {!loadingFsadu && !errorFsadu && !simuladoFinishedResult && Array.isArray(cache.fsadu[currentAssunto.id]) && cache.fsadu[currentAssunto.id].length > 0 && (() => {
                    const questions = cache.fsadu[currentAssunto.id];
                    const q = questions[simuladoCurrentIdx] || questions[0];
                    const letras = ['A', 'B', 'C', 'D', 'E'];
                    const answeredCount = Object.keys(simuladoAnswers).length;

                    return (
                      <div className="space-y-4">
                        <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${cardCls}`}>
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1.5 rounded-xl bg-orange-500 text-white font-extrabold text-xs flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              {formatSeconds(simuladoElapsedSec)}
                            </span>
                            <span className="text-xs font-extrabold">
                              Questão {simuladoCurrentIdx + 1} de {questions.length}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold ${mutedCls}`}>
                              Respondidas: {answeredCount}/{questions.length}
                            </span>
                            <button
                              type="button"
                              onClick={() => fetchFsadu(currentAssunto.id, true)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 ${cardCls}`}
                            >
                              <RefreshCw className="w-3.5 h-3.5 text-orange-500" />
                              Novas 30q
                            </button>
                          </div>
                        </div>

                        <div className={`p-3 rounded-2xl border flex flex-wrap gap-1.5 ${cardCls}`}>
                          {questions.map((_, idx) => {
                            const isCurr = idx === simuladoCurrentIdx;
                            const isAns = simuladoAnswers[idx] !== undefined;
                            return (
                              <button
                                type="button"
                                key={idx}
                                onClick={() => setSimuladoCurrentIdx(idx)}
                                className={`w-8 h-8 rounded-lg text-xs font-extrabold ${
                                  isCurr
                                    ? 'bg-orange-500 text-white'
                                    : isAns
                                    ? 'bg-orange-500/20 text-orange-500 border border-orange-500'
                                    : dm
                                    ? 'bg-zinc-900 text-zinc-400'
                                    : 'bg-zinc-100 text-zinc-700'
                                }`}
                              >
                                {idx + 1}
                              </button>
                            );
                          })}
                        </div>

                        <div className={`p-5 sm:p-7 rounded-3xl border space-y-5 ${cardCls}`}>
                          <span className="px-3 py-1 rounded-xl bg-orange-500/15 text-orange-500 text-xs font-extrabold">
                            FSADU • DIFÍCIL • QUESTÃO {simuladoCurrentIdx + 1}
                          </span>

                          {q.textoBase && (
                            <p className={`p-4 rounded-2xl text-xs sm:text-sm italic border-l-4 border-orange-500 ${
                              dm ? 'bg-black text-zinc-300' : 'bg-orange-50/50 text-zinc-800'
                            }`}>
                              {q.textoBase}
                            </p>
                          )}

                          <p className="text-sm sm:text-base font-bold leading-relaxed">{q.enunciado}</p>

                          <div className="space-y-2">
                            {(q.alternativas || []).map((alt, optIdx) => {
                              const selected = simuladoAnswers[simuladoCurrentIdx] === optIdx;
                              return (
                                <button
                                  type="button"
                                  key={optIdx}
                                  onClick={() =>
                                    setSimuladoAnswers((prev) => ({
                                      ...prev,
                                      [simuladoCurrentIdx]: optIdx
                                    }))
                                  }
                                  className={`w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm flex items-start gap-2.5 transition ${
                                    selected
                                      ? 'bg-orange-500 text-white border-orange-500 font-bold'
                                      : dm
                                      ? 'bg-black border-zinc-800 hover:border-orange-500'
                                      : 'bg-white border-zinc-200 hover:border-orange-500'
                                  }`}
                                >
                                  <span className="font-extrabold shrink-0">{letras[optIdx]})</span>
                                  <span>{String(alt || '').replace(/^[A-E]\)\s*/i, '')}</span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="pt-4 border-t border-inherit flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              disabled={simuladoCurrentIdx === 0}
                              onClick={() => setSimuladoCurrentIdx((i) => Math.max(0, i - 1))}
                              className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1 disabled:opacity-40 ${cardCls}`}
                            >
                              <ChevronLeft className="w-4 h-4" />
                              Anterior
                            </button>

                            <div className="flex items-center gap-2">
                              {simuladoCurrentIdx < questions.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => setSimuladoCurrentIdx((i) => i + 1)}
                                  className="px-4 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-extrabold flex items-center gap-1"
                                >
                                  Próxima
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={handleFinishFsadu}
                                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold"
                              >
                                Finalizar Simulado
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {simuladoFinishedResult && (
                    <div className="space-y-5">
                      <div className="p-6 rounded-3xl bg-orange-500 text-white">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <p className="text-xs font-extrabold uppercase text-orange-100">
                              Correção Finalizada • Simulado FSADU Difícil
                            </p>
                            <h3 className="text-3xl font-extrabold mt-1">
                              Nota: {simuladoFinishedResult.scorePercent}%
                            </h3>
                            <p className="text-sm text-orange-50 mt-1">
                              Acertos: <strong>{simuladoFinishedResult.correctCount}/{simuladoFinishedResult.totalCount}</strong> • Tempo: <strong>{formatSeconds(simuladoFinishedResult.durationSeconds)}</strong>
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={startFsaduSession}
                              className="px-4 py-2.5 rounded-xl bg-white text-orange-600 font-extrabold text-xs"
                            >
                              Refazer
                            </button>
                            <button
                              type="button"
                              onClick={() => fetchFsadu(currentAssunto.id, true)}
                              className="px-4 py-2.5 rounded-xl bg-black text-white font-extrabold text-xs"
                            >
                              Gerar 30 Novas
                            </button>
                          </div>
                        </div>
                      </div>

                      {simuladoFinishedResult.questions.map((q, idx) => {
                        const userAns = simuladoFinishedResult.answers[idx];
                        const isRight = userAns === q.corretaIndex;
                        const letras = ['A', 'B', 'C', 'D', 'E'];

                        return (
                          <div key={idx} className={`p-5 rounded-3xl border space-y-3 ${cardCls}`}>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-extrabold text-orange-500">QUESTÃO {idx + 1}</span>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                                isRight ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'
                              }`}>
                                {isRight ? 'Acertou' : 'Errou (no Caderno de Erros)'}
                              </span>
                            </div>
                            {q.textoBase && <p className={`text-xs italic p-3 rounded-xl ${dm ? 'bg-black' : 'bg-zinc-50'}`}>{q.textoBase}</p>}
                            <p className="text-sm font-bold">{q.enunciado}</p>
                            <div className="space-y-1.5">
                              {(q.alternativas || []).map((alt, optIdx) => {
                                const rightOpt = optIdx === q.corretaIndex;
                                const userOpt = optIdx === userAns;
                                return (
                                  <div
                                    key={optIdx}
                                    className={`p-3 rounded-xl text-xs border flex gap-2 ${
                                      rightOpt
                                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500 font-bold'
                                        : userOpt
                                        ? 'bg-rose-500/15 border-rose-500 text-rose-500 font-bold'
                                        : dm
                                        ? 'border-zinc-800 text-zinc-400'
                                        : 'border-zinc-200 text-zinc-700'
                                    }`}
                                  >
                                    <span className="font-extrabold">{letras[optIdx]})</span>
                                    <span>{String(alt || '').replace(/^[A-E]\)\s*/i, '')}</span>
                                  </div>
                                );
                              })}
                            </div>
                            <div className={`p-3.5 rounded-2xl text-xs ${dm ? 'bg-black' : 'bg-zinc-50'}`}>
                              <span className="font-extrabold text-orange-500 block mb-1">Comentário:</span>
                              <p className="whitespace-pre-line">{q.comentarioDetalhado}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TELA 4: CADERNO DE ERROS
             ================================================================ */}
          {activeTab === 'erros' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold">Caderno de Erros</h2>
                  <p className={`text-xs ${mutedCls}`}>
                    Questões erradas salvas automaticamente com assunto, resposta, comentário e opção de refazer.
                  </p>
                </div>

                <select
                  value={erroFilterDisciplina}
                  onChange={(e) => setErroFilterDisciplina(e.target.value)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border outline-none ${
                    dm ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-300 text-black'
                  }`}
                >
                  <option value="todas">Todas as Disciplinas</option>
                  {DISCIPLINAS.map((d) => (
                    <option key={d.id} value={d.nome}>
                      {d.nome}
                    </option>
                  ))}
                </select>
              </div>

              {(() => {
                const list = (progress.errorNotebook || []).filter(
                  (e) => erroFilterDisciplina === 'todas' || e.disciplina === erroFilterDisciplina
                );
                const listFsadu = list.filter((e) => String(e.id || '').startsWith('err-fsadu-'));
                const grupos = {};
                listFsadu.forEach((e) => { const dia = e.date || 'Sem data'; if (!grupos[dia]) grupos[dia] = {}; if (!grupos[dia][e.disciplina]) grupos[dia][e.disciplina] = []; grupos[dia][e.disciplina].push(e); });
                if (list.length === 0) {
                  return (
                    <div className={`p-10 rounded-3xl border text-center space-y-2 ${cardCls}`}>
                      <CheckCircle2 className="w-11 h-11 text-orange-500 mx-auto" />
                      <p className="font-extrabold text-sm">Nenhum erro registrado neste filtro.</p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {Object.entries(grupos).map(([dia, discs]) => (
  <div key={dia} style={{ marginBottom: 20 }}>
    <strong style={{ fontSize: 17 }}>{dia}</strong>
    <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 10 }}>{Object.values(discs).flat().length} questões • {Object.keys(discs).length} disciplinas</div>
    {Object.entries(discs).map(([disc, erros]) => (
      <details key={disc} style={{ marginBottom: 10, border: dm ? '1px solid #27272a' : '1px solid #e5e7eb', borderRadius: 14, background: dm ? '#09090b' : '#fff', color: dm ? '#ffffff' : '#000000', padding: 14 }}>
        <summary style={{ cursor: 'pointer', fontSize: 15 }}><strong>{disc}:</strong> {erros.length}</summary>
        <div style={{ marginTop: 12 }}>
        {erros.map((erro) => {
                      const ass = EDITAL_ASSUNTOS.find((a) => a.id === erro.assuntoId);
                      const letras = ['A', 'B', 'C', 'D', 'E'];
                      const redo = redoErrorState[erro.id];

                      return (
                        <div
                          key={erro.id}
                          className={`p-5 rounded-3xl border space-y-3.5 ${cardCls} ${erro.reviewed ? 'opacity-65' : ''}`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-extrabold text-orange-500">
                                {erro.disciplina} • {erro.date}
                              </span>
                              <p className="text-xs font-bold">{ass?.titulo || erro.assuntoId}</p>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setRedoErrorState((prev) => ({
                                    ...prev,
                                    [erro.id]: prev[erro.id] ? undefined : { selected: null, checked: false }
                                  }))
                                }
                                className="px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-extrabold flex items-center gap-1"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Refazer
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setProgress((prev) => ({
                                    ...prev,
                                    errorNotebook: prev.errorNotebook.map((item) =>
                                      item.id === erro.id ? { ...item, reviewed: !item.reviewed } : item
                                    )
                                  }))
                                }
                                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                                  erro.reviewed
                                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500'
                                    : cardCls
                                }`}
                              >
                                {erro.reviewed ? 'Revisado ✓' : 'Marcar como revisado'}
                              </button>
                            </div>
                          </div>

                          {erro.textoBase && (
                            <p className={`text-xs italic p-3 rounded-xl ${dm ? 'bg-black' : 'bg-zinc-50'}`}>
                              {erro.textoBase}
                            </p>
                          )}

                          <p className="text-sm font-bold">{erro.enunciado}</p>

                          {redo ? (
                            <div className="space-y-2">
                              {(erro.alternativas || []).map((alt, i) => {
                                const isSel = redo.selected === i;
                                const isRight = i === erro.correctAnswer;
                                return (
                                  <button
                                    type="button"
                                    key={i}
                                    onClick={() =>
                                      setRedoErrorState((prev) => ({
                                        ...prev,
                                        [erro.id]: { selected: i, checked: true }
                                      }))
                                    }
                                    className={`w-full text-left p-3 rounded-xl border text-xs flex gap-2 ${
                                      redo.checked
                                        ? isRight
                                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500 font-bold'
                                          : isSel
                                          ? 'bg-rose-500/15 border-rose-500 text-rose-500 font-bold'
                                          : dm
                                          ? 'border-zinc-800'
                                          : 'border-zinc-200'
                                        : dm
                                        ? 'border-zinc-800 hover:border-orange-500'
                                        : 'border-zinc-200 hover:border-orange-500'
                                    }`}
                                  >
                                    <span className="font-extrabold">{letras[i]})</span>
                                    <span>{String(alt || '').replace(/^[A-E]\)\s*/i, '')}</span>
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-500">
                                <span className="font-extrabold block">Minha resposta:</span>
                                {erro.userAnswer >= 0
                                  ? `${letras[erro.userAnswer]}) ${erro.alternativas?.[erro.userAnswer] || ''}`
                                  : 'Não respondida'}
                              </div>
                              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-500">
                                <span className="font-extrabold block">Resposta certa:</span>
                                {`${letras[erro.correctAnswer]}) ${erro.alternativas?.[erro.correctAnswer] || ''}`}
                              </div>
                            </div>
                          )}

                          <div className={`p-3.5 rounded-2xl text-xs ${dm ? 'bg-black' : 'bg-zinc-50'}`}>
                            <span className="font-extrabold text-orange-500 block mb-1">Comentário:</span>
                            <p className="whitespace-pre-line">{erro.explanation}</p>
                          </div>
                        </div>
                      );
                    })}
                         </div>
      </details>
    ))}
  </div>
))}
</div>
);
})()}
              </div>
)}

          {/* ================================================================
              TELA 5: REVISÕES ESPAÇADAS (1, 7, 15 E 30 DIAS)
             ================================================================ */}
          {activeTab === 'revisoes' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-extrabold">Revisões Espaçadas (1, 7, 15 e 30 dias)</h2>
                <p className={`text-xs ${mutedCls}`}>
                  Agendadas automaticamente ao clicar em "Marcar teoria como concluída".
                </p>
              </div>

              {(progress.revisions || []).length === 0 ? (
                <div className={`p-10 rounded-3xl border text-center space-y-3 ${cardCls}`}>
                  <Calendar className="w-11 h-11 text-orange-500 mx-auto" />
                  <p className="font-extrabold text-sm">Nenhuma revisão agendada ainda.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {[...(progress.revisions || [])]
                    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
                    .map((rev) => {
                      const ass = EDITAL_ASSUNTOS.find((a) => a.id === rev.assuntoId);
                      const isToday = !rev.completed && rev.dueDate <= getTodayStr();
                      return (
                        <div
                          key={rev.id}
                          className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cardCls} ${
                            rev.completed ? 'opacity-60' : isToday ? 'border-orange-500' : ''
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-orange-500 text-white">
                                {rev.stage}
                              </span>
                              <span className={`text-xs font-bold ${isToday ? 'text-orange-500' : mutedCls}`}>
                                {rev.dueDate.split('-').reverse().join('/')}
                              </span>
                            </div>
                            <p className="font-bold text-sm mt-1">{ass?.titulo || rev.assuntoId}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openAssunto(rev.assuntoId, 'teoria')}
                              className={`px-3 py-2 rounded-xl text-xs font-bold border ${cardCls}`}
                            >
                              Abrir Aula
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setProgress((prev) => ({
                                  ...prev,
                                  revisions: prev.revisions.map((r) =>
                                    r.id === rev.id ? { ...r, completed: !r.completed } : r
                                  )
                                }))
                              }
                              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                                rev.completed ? 'bg-emerald-500/15 text-emerald-500' : 'bg-orange-500 text-white'
                              }`}
                            >
                              {rev.completed ? 'Concluída ✓' : 'Concluir'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TELA 6: SIMULADOS
             ================================================================ */}
          {activeTab === 'simulados' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-extrabold">Simulados FSADU</h2>
              </div>

              <SimuladoProva
                apiKey={apiKey}
                dm={dm}
                cardCls={cardCls}
                mutedCls={mutedCls}
                onFinish={(r, erros) =>
                  setProgress((prev) => ({
                    ...prev,
                    simuladosHistory: [
                      {
                        id: 'prova-' + Date.now(),
                        assuntoId: 'prova-completa',
                        date: getTodayStr(),
                        durationSeconds: r.duracao,
                        scorePercent: r.nota,
                        correctCount: r.acertos,
                        totalCount: r.total,
                      },
                      ...(prev.simuladosHistory || []),
                    ],
                    errorNotebook: [...erros, ...(prev.errorNotebook || [])],
                  }))
                }
              />

              <div>
                <h2 className="text-base font-extrabold">Histórico</h2>
                <p className={`text-xs ${mutedCls}`}>
                  Tentativas, notas em %, tempo gasto e melhor nota por assunto.
                </p>
              </div>

              {(progress.simuladosHistory || []).length === 0 ? (
                <div className={`p-10 rounded-3xl border text-center space-y-3 ${cardCls}`}>
                  <Trophy className="w-11 h-11 text-orange-500 mx-auto" />
                  <p className="font-extrabold text-sm">Nenhum simulado realizado ainda.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('edital')}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-extrabold text-xs"
                  >
                    Escolher Assunto no Edital
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {(progress.simuladosHistory || []).map((sim) => {
                    const ass = EDITAL_ASSUNTOS.find((a) => a.id === sim.assuntoId);
                    const bestNota = Math.max(
                      ...(progress.simuladosHistory || [])
                        .filter((s) => s.assuntoId === sim.assuntoId)
                        .map((s) => s.scorePercent)
                    );

                    return (
                      <div key={sim.id} className={`p-5 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cardCls}`}>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-orange-500 text-white">
                              Nota: {sim.scorePercent}%
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-orange-500/15 text-orange-500">
                              Melhor nota: {bestNota}%
                            </span>
                            <span className={`text-xs ${mutedCls}`}>{sim.date}</span>
                          </div>
                          <p className="font-bold text-sm mt-1.5">{ass?.titulo || sim.assuntoId}</p>
                          <p className={`text-xs mt-0.5 ${mutedCls}`}>
                            {sim.correctCount}/{sim.totalCount} acertos • Tempo: {formatSeconds(sim.durationSeconds)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedAssuntoId(sim.assuntoId);
                              setAssuntoMode('fsadu');
                              setSimuladoFinishedResult(sim);
                              setActiveTab('assunto');
                            }}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${cardCls}`}
                          >
                            Ver Gabarito
                          </button>
                          <button
                            type="button"
                            onClick={() => openAssunto(sim.assuntoId, 'fsadu')}
                            className="px-3.5 py-2 rounded-xl bg-orange-500 text-white text-xs font-extrabold"
                          >
                            Refazer
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              TELA 7: CONFIGURAÇÕES
             ================================================================ */}
          {activeTab === 'config' && (
            <div className="max-w-2xl space-y-5">
              <h2 className="text-xl font-extrabold">Configurações</h2>

              <div className={`p-5 rounded-3xl border space-y-5 ${cardCls}`}>
                <div className="space-y-2 hidden">
                  <h3 className="font-extrabold text-sm flex items-center gap-2">
                    <Key className="w-4 h-4 text-orange-500" />
                    Chave GEMINI_API_KEY ({GEMINI_MODELS[0]})
                  </h3>
                  <p className={`text-xs ${mutedCls}`}>
                    Salva localmente no navegador para gerar aulas, 25 questões de fixação e 12 questões FSADU difícil.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="password"
                      value={apiKeyDraft !== '' ? apiKeyDraft : apiKey}
                      onChange={(e) => setApiKeyDraft(e.target.value)}
                      placeholder="AIzaSy..."
                      className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
                        dm ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-300 text-black'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveApiKey(apiKeyDraft !== '' ? apiKeyDraft : apiKey)}
                      className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs"
                    >
                      Salvar Chave
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-inherit flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-sm">Modo Escuro / Claro</h3>
                    <p className={`text-xs ${mutedCls}`}>Salva sua preferência automaticamente.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
                    className="px-4 py-2.5 rounded-xl bg-orange-500 text-white font-extrabold text-xs flex items-center gap-2"
                  >
                    {dm ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {dm ? 'Modo Claro' : 'Modo Escuro'}
                  </button>
                </div>

                <div className="pt-4 border-t border-inherit flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-sm">Meta Diária de Questões</h3>
                    <p className={`text-xs ${mutedCls}`}>Quantidade diária exibida no Dashboard.</p>
                  </div>
                  <div className="flex gap-2">
                    {[15, 30, 50, 75].map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => {
                          setProgress((prev) => ({ ...prev, dailyGoal: g }));
                          showToast(`Meta diária: ${g} questões`);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                          progress.dailyGoal === g
                            ? 'bg-orange-500 border-orange-500 text-white'
                            : cardCls
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-inherit flex flex-col gap-3">
  <div>
    <h3 className="font-extrabold text-sm">Data da Prova</h3>
    <p className={`text-xs ${mutedCls}`}>Usada pra mostrar quantos dias faltam no topo da tela.</p>
  </div>
  <input
    type="date"
    value={progress.examDate || ''}
    onChange={(e) => {
      setProgress((prev) => ({ ...prev, examDate: e.target.value }));
      showToast('Data da prova salva');
    }}
    className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${cardCls}`}
  />
</div>
                <div className="pt-4 border-t border-inherit flex items-center justify-between gap-4 hidden">
                  <div>
                    <h3 className="font-extrabold text-sm">Exportar Progresso (JSON)</h3>
                    <p className={`text-xs ${mutedCls}`}>Salva cópia do seu progresso e caderno de erros.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([JSON.stringify({ progress, cache }, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `gm-imperatriz-fsadu-${getTodayStr()}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                      showToast('Backup JSON exportado!');
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border flex items-center gap-1.5 ${cardCls}`}
                  >
                    <Download className="w-4 h-4 text-orange-500" />
                    Exportar
                  </button>
                </div>

                <div className="pt-4 border-t border-inherit flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-sm text-rose-500">Sair da conta</h3>
                    <p className={`text-xs ${mutedCls}`}>Sai da tua conta neste celular. Teu progresso fica salvo na nuvem.</p>
                  </div>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => { localStorage.removeItem('sb_session'); localStorage.removeItem('gm_itz_fsadu_progress_v1'); localStorage.removeItem('gm_itz_fsadu_cache_v1'); localStorage.removeItem('gm_itz_fsadu_gemini_key_v1'); window.location.reload(); }}
                      className="px-4 py-2.5 rounded-xl bg-rose-500/15 text-rose-500 font-extrabold text-xs flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" />
                      Sair da conta
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const resetObj = { ...DEFAULT_PROGRESS, darkMode: progress.darkMode };
                          setProgress(resetObj);
                          saveProgressData(resetObj);
                          setDisplaySeconds(0);
                          pendingSecondsRef.current = 0;
                          setConfirmReset(false);
                          showToast('Progresso zerado.');
                        }}
                        className="px-4 py-2 rounded-xl bg-rose-600 text-white font-extrabold text-xs"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border ${cardCls}`}
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MENU INFERIOR MOBILE */}
      <nav
        className={`md:hidden fixed bottom-0 inset-x-0 z-30 border-t px-1 py-1.5 flex items-center justify-around ${
          dm ? 'bg-black/95 border-zinc-800' : 'bg-white/95 border-zinc-200'
        }`}
      >
        {[
          { id: 'dashboard', label: 'Início', icon: BarChart3 },
          { id: 'edital', label: 'Edital', icon: BookOpen },
          { id: 'erros', label: 'Erros', icon: AlertCircle },
          { id: 'revisoes', label: 'Revisões', icon: Calendar },
          { id: 'simulados', label: 'Simulados', icon: Trophy },
          { id: 'config', label: 'Ajustes', icon: Settings }
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-extrabold ${
                active ? 'text-orange-500' : mutedCls
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}


function SimuladoProva({ apiKey, dm, cardCls, mutedCls, onFinish }) {
  const [stage, setStage] = useState('idle');
  const [step, setStep] = useState('');
  const [erro, setErro] = useState('');
  const [questoes, setQuestoes] = useState([]);
  const [respostas, setRespostas] = useState({});
  const [idx, setIdx] = useState(0);
  const [tempo, setTempo] = useState(4 * 60 * 60);
  const [resultado, setResultado] = useState(null);
  const finalizouRef = useRef(false);

  const gerarBloco = async (disciplina, qtd) => {
    const assuntos = shuffleArray(EDITAL_ASSUNTOS.filter((a) => a.disciplina === disciplina)).slice(0, qtd);
    const lista = assuntos.map((a) => a.id + ' - ' + a.titulo).join('\n');
    const prompt = 'Você é examinador da banca FSADU, concurso Guarda Municipal de Imperatriz-MA. Elabore EXATAMENTE ' + qtd + ' questões inéditas, nível DIFÍCIL, de ' + disciplina + ', uma para cada assunto abaixo, na ordem:\n' + lista + '\nRegras: estilo FSADU, situação-problema quando couber, lei seca sem inventar artigos, 5 alternativas parecidas, comentário detalhado da correta e do erro das demais. No campo assuntoId, coloque só o código do assunto, exemplo 1.1.';
    const payload = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.6, responseSchema: { type: 'OBJECT', properties: { questoes: { type: 'ARRAY', items: { type: 'OBJECT', properties: { assuntoId: { type: 'STRING' }, textoBase: { type: 'STRING' }, enunciado: { type: 'STRING' }, alternativas: { type: 'ARRAY', items: { type: 'STRING' } }, corretaIndex: { type: 'INTEGER' }, comentarioDetalhado: { type: 'STRING' } }, required: ['assuntoId', 'enunciado', 'alternativas', 'corretaIndex', 'comentarioDetalhado'] } } }, required: ['questoes'] } } };
    const res = await callGemini35Flash(payload, apiKey);
    const qs = Array.isArray(res?.questoes) ? res.questoes : [];
    return qs.map((q, i) => ({ ...q, disciplina, assuntoId: assuntos[i]?.id || q.assuntoId }));
  };

  const criar = async () => {
    setStage('loading'); setErro(''); finalizouRef.current = false;
    try {
      const plano = [['Língua Portuguesa', 10], ['Língua Portuguesa', 10], ['Raciocínio Lógico', 10], ['Noções de Informática', 10], ['Guarda Municipal', 10], ['Guarda Municipal', 10], ['Guarda Municipal', 10]];
      let todas = [];
      for (let i = 0; i < plano.length; i++) {
        setStep('Gerando ' + plano[i][0] + '... ' + todas.length + ' de 70 questões prontas');
        const bloco = await gerarBloco(plano[i][0], plano[i][1]);
        if (bloco.length === 0) throw new Error('A IA não retornou questões de ' + plano[i][0] + '. Tenta de novo.');
        todas = [...todas, ...bloco];
      }
      setQuestoes(todas.slice(0, 70)); setRespostas({}); setIdx(0); setTempo(4 * 60 * 60); setResultado(null); setStage('prova');
    } catch (e) { setErro(e?.message || 'Erro ao gerar o simulado.'); setStage('idle'); }
  };

  const finalizar = () => {
    if (finalizouRef.current || questoes.length === 0) return;
    finalizouRef.current = true;
    let acertos = 0; const porDisc = {}; const erros = [];
    questoes.forEach((q, i) => {
      if (!porDisc[q.disciplina]) porDisc[q.disciplina] = { acertos: 0, total: 0 };
      porDisc[q.disciplina].total++;
      if (respostas[i] === q.corretaIndex) { acertos++; porDisc[q.disciplina].acertos++; }
      else erros.push({ id: 'err-fsadu-prova-' + q.assuntoId + '-' + i + '-' + Date.now(), assuntoId: q.assuntoId, disciplina: q.disciplina, textoBase: q.textoBase || '', enunciado: q.enunciado, alternativas: q.alternativas || [], userAnswer: respostas[i] !== undefined ? respostas[i] : -1, correctAnswer: q.corretaIndex, explanation: q.comentarioDetalhado || '', reviewed: false, date: getTodayStr() });
    });
    const nota = Math.round((acertos / questoes.length) * 100);
    setResultado({ acertos, total: questoes.length, nota, porDisc });
    setStage('resultado');
    if (onFinish) onFinish({ nota, acertos, total: questoes.length, duracao: 4 * 60 * 60 - tempo }, erros);
  };

  useEffect(() => {
    if (stage !== 'prova') return;
    if (tempo <= 0) { finalizar(); return; }
    const t = setInterval(() => setTempo((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [stage, tempo]);

  if (stage === 'loading') return (<div className={'p-6 rounded-3xl border text-center space-y-3 ' + cardCls}><RefreshCw className="w-10 h-10 text-orange-500 mx-auto animate-spin" /><p className="font-extrabold text-sm">Criando teu simulado estilo prova...</p><p className={'text-xs ' + mutedCls}>{step}</p><p className={'text-xs ' + mutedCls}>São 7 blocos, demora alguns minutos. Não fecha o app.</p></div>);

  if (stage === 'prova') {
    const q = questoes[idx]; const respondidas = Object.keys(respostas).length;
    return (<div className={'p-5 rounded-3xl border space-y-4 ' + cardCls}>
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-extrabold">Questão {idx + 1} de {questoes.length}</span><span className="px-3 py-1.5 rounded-xl bg-zinc-800 text-white text-xs font-extrabold">Tempo restante: {formatSeconds(tempo)}</span><span className={'text-xs font-bold ' + mutedCls}>{respondidas} respondidas</span></div>
      <p className="text-[11px] font-extrabold text-orange-500 uppercase">{q.disciplina}</p>
      {q.textoBase ? <p className={'text-sm whitespace-pre-wrap ' + mutedCls}>{q.textoBase}</p> : null}
      <p className="font-bold text-sm whitespace-pre-wrap">{q.enunciado}</p>
      <div className="space-y-2">{(q.alternativas || []).map((alt, i) => (<button key={i} type="button" onClick={() => setRespostas((p) => ({ ...p, [idx]: i }))} className={'w-full text-left p-3.5 rounded-2xl border text-sm font-bold ' + (respostas[idx] === i ? 'bg-orange-500 text-white border-orange-500' : cardCls)}>{'ABCDE'[i]}) {alt}</button>))}</div>
      <div className="flex items-center justify-between gap-2"><button type="button" disabled={idx === 0} onClick={() => setIdx(idx - 1)} className={'px-4 py-2.5 rounded-xl border text-xs font-extrabold ' + cardCls}>Anterior</button>{idx < questoes.length - 1 ? <button type="button" onClick={() => setIdx(idx + 1)} className="px-4 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-extrabold">Próxima</button> : <button type="button" onClick={finalizar} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">Entregar prova</button>}</div>
      <div><p className={'text-[11px] font-extrabold uppercase mb-2 ' + mutedCls}>Cartão de respostas</p><div className="flex flex-wrap gap-1.5">{questoes.map((_, i) => (<button key={i} type="button" onClick={() => setIdx(i)} className={'w-9 h-9 rounded-lg text-xs font-extrabold border ' + (i === idx ? 'bg-orange-500 text-white border-orange-500' : respostas[i] !== undefined ? 'bg-emerald-500/20 text-emerald-500 border-emerald-500' : cardCls)}>{i + 1}</button>))}</div></div>
      <button type="button" onClick={finalizar} className="w-full py-3 rounded-2xl bg-emerald-600 text-white text-sm font-extrabold">Finalizar e entregar ({respondidas}/{questoes.length} respondidas)</button>
    </div>);
  }

  if (stage === 'resultado' && resultado) return (<div className="space-y-4">
    <div className="p-6 rounded-3xl bg-orange-500 text-white"><p className="text-xs font-extrabold uppercase text-orange-100">Simulado estilo prova finalizado</p><h3 className="text-3xl font-extrabold mt-1">Nota: {resultado.nota}%</h3><p className="text-sm font-bold">{resultado.acertos} de {resultado.total} acertos. Os erros já foram pro Caderno de Erros.</p></div>
    <div className={'p-5 rounded-3xl border space-y-2 ' + cardCls}>{Object.entries(resultado.porDisc).map(([d, v]) => (<div key={d} className="flex items-center justify-between text-sm font-bold"><span>{d}</span><span className="text-orange-500">{v.acertos}/{v.total}</span></div>))}</div>
    {questoes.map((q, i) => (<div key={i} className={'p-5 rounded-3xl border space-y-2 ' + cardCls}><p className="text-[11px] font-extrabold text-orange-500 uppercase">{i + 1}. {q.disciplina} {respostas[i] === q.corretaIndex ? '✓ acertou' : '✗ errou'}</p><p className="font-bold text-sm whitespace-pre-wrap">{q.enunciado}</p><p className="text-xs font-bold">Tua resposta: {respostas[i] !== undefined ? 'ABCDE'[respostas[i]] : 'em branco'} • Gabarito: {'ABCDE'[q.corretaIndex]}</p><p className={'text-xs whitespace-pre-wrap ' + mutedCls}>{q.comentarioDetalhado}</p></div>))}
    <button type="button" onClick={() => setStage('idle')} className="w-full py-3 rounded-2xl bg-orange-500 text-white text-sm font-extrabold">Criar outro simulado</button>
  </div>);

  return (<div className={'p-6 rounded-3xl border space-y-3 ' + cardCls}>
    <h3 className="font-extrabold text-base">Simulado estilo prova FSADU</h3>
    <p className={'text-xs ' + mutedCls}>70 questões difíceis em 4 horas, sem gabarito durante a prova. Português 20, Raciocínio Lógico 10, Informática 10 e Guarda Municipal 30. Os erros vão pro Caderno de Erros pra refazer.</p>
    {erro ? <p className="text-xs font-bold text-rose-500">{erro}</p> : null}
    <button type="button" onClick={criar} className="w-full py-3.5 rounded-2xl bg-orange-500 text-white text-sm font-extrabold">Criar simulado de 70 questões</button>
  </div>);
}

const SUPABASE_URL = 'https://chukstkwmbalpyszaedw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_JG_XrqKaGf3sKrQdyum03w_ddWpQRiP';

function ContaGate({ children }) {
  const [user, setUser] = useState(null);
  const [stage, setStage] = useState('carregando');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [chave, setChave] = useState('');
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);
  const sessionRef = useRef(null);

  const headers = (token) => ({ apikey: SUPABASE_KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) });

  const buscarDados = async (session) => {
    const res = await fetch(SUPABASE_URL + '/rest/v1/user_data?user_id=eq.' + session.user.id + '&select=*', { headers: headers(session.access_token) });
    const rows = await res.json().catch(() => []);
    return Array.isArray(rows) ? rows[0] : null;
  };

  const salvarNuvem = async (session, dados) => {
    await fetch(SUPABASE_URL + '/rest/v1/user_data', { method: 'POST', headers: { ...headers(session.access_token), Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ user_id: session.user.id, ...dados, updated_at: new Date().toISOString() }) });
  };

  const entrarComSessao = async (session) => {
    sessionRef.current = session;
    localStorage.setItem('sb_session', JSON.stringify(session));
    const row = await buscarDados(session);
    if (row?.progress) localStorage.setItem('gm_itz_fsadu_progress_v1', JSON.stringify(row.progress));
    const chaveSalva = row?.gemini_key || localStorage.getItem('gm_itz_fsadu_gemini_key_v1'); if (chaveSalva) { localStorage.setItem('gm_itz_fsadu_gemini_key_v1', chaveSalva); setUser(session.user); setStage('app'); }
    else setStage('chave');
  };

  useEffect(() => {
    const raw = localStorage.getItem('sb_session');
    if (raw) { try { const s = JSON.parse(raw); fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: headers(), body: JSON.stringify({ refresh_token: s.refresh_token }) }).then((r) => r.json()).then((d) => entrarComSessao(d.access_token ? d : s)).catch(() => entrarComSessao(s)); return; } catch (_) {} }
    setStage('login');
  }, []);

  useEffect(() => {
    if (stage !== 'app') return;
    const t = setInterval(() => {
      const session = sessionRef.current; if (!session) return;
      let progress = null;
      try { progress = JSON.parse(localStorage.getItem('gm_itz_fsadu_progress_v1') || 'null'); } catch (_) {}
      salvarNuvem(session, { progress, gemini_key: localStorage.getItem('gm_itz_fsadu_gemini_key_v1') || '' });
    }, 10000);
    return () => clearInterval(t);
  }, [stage]);

  const autenticar = async (criar) => {
    setBusy(true); setErro('');
    try {
      const url = criar ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password';
      const res = await fetch(SUPABASE_URL + url, { method: 'POST', headers: headers(), body: JSON.stringify({ email: email.trim(), password: senha }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.msg || data.message || data.error_description || 'Não deu pra entrar. Confere e-mail e senha.');
      if (!data.access_token) throw new Error('Conta criada, mas falta confirmar o e-mail. Desliga o Confirm email no Supabase e tenta entrar.');
      await entrarComSessao(data);
    } catch (e) { setErro(e.message); }
    setBusy(false);
  };

  const salvarChave = async () => {
    if (!chave.trim()) { setErro('Cola tua chave API pra continuar.'); return; }
    setBusy(true); setErro('');
    localStorage.setItem('gm_itz_fsadu_gemini_key_v1', chave.trim());
    let progress = null;
    try { progress = JSON.parse(localStorage.getItem('gm_itz_fsadu_progress_v1') || 'null'); } catch (_) {}
    await salvarNuvem(sessionRef.current, { progress, gemini_key: chave.trim() });
    setUser(sessionRef.current.user); setStage('app'); setBusy(false);
  };

  const entrarGoogle = () => { window.location.href = SUPABASE_URL + '/auth/v1/authorize?provider=google&redirect_to=' + encodeURIComponent(window.location.origin); };   useEffect(() => { const h = new URLSearchParams(window.location.hash.slice(1)); const at = h.get('access_token'); if (!at) return; const rt = h.get('refresh_token'); window.history.replaceState(null, '', window.location.pathname); fetch(SUPABASE_URL + '/auth/v1/user', { headers: { ...headers(), Authorization: 'Bearer ' + at } }).then((r) => r.json()).then((user) => { if (!user || !user.id) { setErro('Não deu pra entrar com o Google. Tenta de novo.'); return; } localStorage.setItem('sb_session', JSON.stringify({ access_token: at, refresh_token: rt, user })); window.location.reload(); }).catch(() => setErro('Não deu pra entrar com o Google. Tenta de novo.')); }, []);   const sair = () => { localStorage.removeItem('sb_session'); window.location.reload(); };

  if (stage === 'app') return (<div>{children}</div>);
  if (stage === 'carregando') return (<div className="min-h-screen flex items-center justify-center bg-black text-white font-extrabold text-sm">Carregando tua conta...</div>);

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
        <div className="text-center"><h1 className="text-white font-extrabold text-xl">GM IMPERATRIZ</h1><p className="text-orange-500 text-xs font-extrabold">Banca FSADU</p></div>
        {stage === 'chave' ? (<>
          <p className="text-zinc-300 text-sm font-bold">Conta criada. Agora cola tua chave API do Gemini. É uma vez só, ela fica salva na tua conta e nunca mais aparece.</p>
          <input type="password" value={chave} onChange={(e) => setChave(e.target.value)} placeholder="Cole sua GEMINI_API_KEY aqui" className="w-full px-4 py-3 rounded-2xl bg-black border border-zinc-700 text-white text-sm outline-none" />
          {erro ? <p className="text-rose-500 text-xs font-bold">{erro}</p> : null}
          <button type="button" disabled={busy} onClick={salvarChave} className="w-full py-3.5 rounded-2xl bg-orange-500 text-white font-extrabold text-sm">{busy ? 'Salvando...' : 'Salvar e entrar no app'}</button>
        </>) : (<>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Seu e-mail" className="w-full px-4 py-3 rounded-2xl bg-black border border-zinc-700 text-white text-sm outline-none" />
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Sua senha (mínimo 6 caracteres)" className="w-full px-4 py-3 rounded-2xl bg-black border border-zinc-700 text-white text-sm outline-none" />
          {erro ? <p className="text-rose-500 text-xs font-bold">{erro}</p> : null}
          <button type="button" disabled={busy} onClick={() => autenticar(false)} className="w-full py-3.5 rounded-2xl bg-orange-500 text-white font-extrabold text-sm">{busy ? 'Entrando...' : 'Entrar'}</button>
          <button type="button" disabled={busy} onClick={() => autenticar(true)} className="w-full py-3.5 rounded-2xl border border-zinc-700 text-white font-extrabold text-sm">Criar conta nova</button>           <button type="button" disabled={busy} onClick={entrarGoogle} className="w-full py-3.5 rounded-2xl bg-white text-zinc-900 font-extrabold text-sm flex items-center justify-center gap-2"><span className="text-base font-black"><span className="text-blue-500">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-500">g</span><span className="text-green-500">l</span><span className="text-red-500">e</span></span> Entrar com Google</button>
        </>)}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <ContaGate><StudyAppContent /></ContaGate>
    </AppErrorBoundary>
  );
}