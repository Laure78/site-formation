/** Permet aux scripts tsx d’importer des modules serveur (`server-only`). */
const Module = require('module');
const originalLoad = Module._load;
Module._load = function stubServerOnly(request, parent, isMain) {
  if (request === 'server-only') return {};
  return originalLoad.apply(this, arguments);
};
