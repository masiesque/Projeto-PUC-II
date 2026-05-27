export function classifyReader(count) {
  if (count <= 5) return 'Leitor Iniciante';
  if (count <= 10) return 'Leitor Regular';
  if (count <= 20) return 'Leitor Ativo';
  return 'Leitor Extremo';
}
