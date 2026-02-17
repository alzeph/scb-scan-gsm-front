export async function validateCsvFile(
  file: File,
  expectedColumns: string[]
): Promise<{ valid: boolean; error?: string }> {
  // 1. Vérification extension / mime
  if (
    !file.name.toLowerCase().endsWith('.csv') ||
    file.type !== 'text/csv'
  ) {
    return { valid: false, error: 'Fichier non CSV' };
  }

  // 2. Lecture du fichier
  const text = await file.text();
  const [headerLine] = text.split('\n');

  if (!headerLine) {
    return { valid: false, error: 'CSV vide' };
  }

  // 3. Extraction des colonnes
  const headers = headerLine
    .trim()
    .split(',')
    .map((h) => h.trim());

  // 4. Vérification des colonnes attendues
  const missingColumns = expectedColumns.filter(
    (col) => !headers.includes(col)
  );

  if (missingColumns.length > 0) {
    return {
      valid: false,
      error: `Colonnes manquantes : ${missingColumns.join(', ')}`,
    };
  }

  return { valid: true };
}
