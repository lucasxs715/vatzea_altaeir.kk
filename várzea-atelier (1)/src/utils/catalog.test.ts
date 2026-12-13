import test from 'node:test';
import assert from 'node:assert/strict';
import { FURNITURE_PIECES } from '../data/atelierData';
import {
  addOrIncrementSelection,
  buildSelectionWhatsAppMessage,
  buildWhatsAppUrl,
  filterPiecesByCategory,
  getTotalSelectedCount,
  updateSelectionQuantity,
  validateProjectInquiry,
} from './catalog';

test('filterPiecesByCategory filters pieces accurately', () => {
  const all = filterPiecesByCategory(FURNITURE_PIECES, 'todas');
  assert.equal(all.length, FURNITURE_PIECES.length);

  const mesas = filterPiecesByCategory(FURNITURE_PIECES, 'mesas');
  assert.ok(mesas.length >= 2);
  assert.ok(mesas.every((p) => p.category === 'mesas'));

  const assentos = filterPiecesByCategory(FURNITURE_PIECES, 'assentos');
  assert.equal(assentos.length, 1);
  assert.equal(assentos[0].id, 'poltrona-brisa');
});

test('selection list adds, increments, and removes items cleanly', () => {
  const piece = FURNITURE_PIECES[0];
  const finishId = piece.finishes[0].id;

  let selection = addOrIncrementSelection([], piece, finishId, 'Comprimento 260 cm');
  assert.equal(selection.length, 1);
  assert.equal(selection[0].quantity, 1);
  assert.equal(selection[0].customNotes, 'Comprimento 260 cm');

  selection = addOrIncrementSelection(selection, piece, finishId);
  assert.equal(selection.length, 1);
  assert.equal(selection[0].quantity, 2);
  assert.equal(getTotalSelectedCount(selection), 2);

  selection = updateSelectionQuantity(selection, piece.id, finishId, -2);
  assert.equal(selection.length, 0);
  assert.equal(getTotalSelectedCount(selection), 0);
});

test('validateProjectInquiry catches missing required fields and accepts valid data', () => {
  const invalid = validateProjectInquiry({
    name: '',
    contact: '123',
    city: '',
    profile: 'cliente',
    message: 'oi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.contact);
  assert.ok(invalid.message);

  const valid = validateProjectInquiry({
    name: 'Marina Duarte',
    contact: '(11) 98888-0000',
    city: 'São Paulo',
    profile: 'arquiteto',
    message: 'Projeto residencial nos Jardins com mesa de 280 cm.',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppUrl encodes contextualized Portuguese message with studio number', () => {
  const piece = FURNITURE_PIECES[0];
  const selection = addOrIncrementSelection([], piece, piece.finishes[0].id);
  const message = buildSelectionWhatsAppMessage(selection, {
    name: 'Rafael Mendes',
    city: 'Campinas/SP',
    profile: 'cliente',
    message: 'Gostaria de prazo e orçamento.',
  });
  const url = buildWhatsAppUrl(message);

  assert.ok(url.startsWith('https://wa.me/5511999990148?text='));
  assert.ok(decodeURIComponent(url).includes('Mesa Onda'));
  assert.ok(decodeURIComponent(url).includes('Rafael Mendes'));
});
