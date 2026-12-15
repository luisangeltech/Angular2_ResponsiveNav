'use strict';

const originalBinding = process.binding;

let needsHttpParserShim = false;
try {
  originalBinding.call(process, 'http_parser');
} catch (_err) {
  needsHttpParserShim = true;
}

if (needsHttpParserShim) {
  const httpCommon = require('_http_common');
  const BaseHTTPParser = httpCommon.HTTPParser;
  const methods = httpCommon.methods;

  class CompatHTTPParser extends BaseHTTPParser {
    constructor(type) {
      super();
      if (type !== undefined) {
        this.initialize(type, {});
      }
    }
  }

  for (const key of Object.getOwnPropertyNames(BaseHTTPParser)) {
    if (key !== 'prototype' && key !== 'length' && key !== 'name') {
      CompatHTTPParser[key] = BaseHTTPParser[key];
    }
  }
  CompatHTTPParser.methods = methods;

  const httpParserBinding = {
    HTTPParser: CompatHTTPParser,
    methods
  };

  process.binding = function binding(name) {
    if (name === 'http_parser') {
      return httpParserBinding;
    }
    return originalBinding.apply(this, arguments);
  };
}
