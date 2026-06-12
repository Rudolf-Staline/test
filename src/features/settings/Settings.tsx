import { useSettingsStore } from '@/hooks/useSettingsStore';
import { storageService } from '@/services/storage/storageService';
import { Button } from '@/components/ui/Button';

export const Settings = () => {
  const { settings, updateSettings } = useSettingsStore();

  const handleClearData = async () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer toutes vos données (notes, favoris, historique) ? Cette action est irréversible.")) {
      await storageService.clearAllData();
      window.location.reload();
    }
  };

  const handleExport = async () => {
    try {
      const data = await storageService.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `omed-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert("Erreur lors de l'export des données.");
      console.error(e);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = event.target?.result as string;
        const data = JSON.parse(json);
        await storageService.importData(data);
        alert("Données importées avec succès.");
        window.location.reload();
      } catch (err) {
        alert("Fichier invalide ou erreur lors de l'import.");
        console.error(err);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-8">
      <h1 className="text-2xl font-serif mb-6">Paramètres</h1>

      <section className="space-y-4">
        <h2 className="text-lg font-medium border-b border-[var(--border)] pb-2">Apparence</h2>

        <div>
          <label className="block text-sm font-medium mb-2">Thème</label>
          <select
            className="w-full p-2 rounded border border-[var(--border)] bg-[var(--bg-secondary)]"
            value={settings.theme}
            onChange={(e) => updateSettings({ theme: e.target.value as any })}
          >
            <option value="light">Clair</option>
            <option value="sepia">Sépia</option>
            <option value="dark">Sombre</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Taille du texte</label>
          <select
            className="w-full p-2 rounded border border-[var(--border)] bg-[var(--bg-secondary)]"
            value={settings.fontSize}
            onChange={(e) => updateSettings({ fontSize: e.target.value as any })}
          >
            <option value="small">Petit</option>
            <option value="medium">Moyen</option>
            <option value="large">Grand</option>
            <option value="xlarge">Très grand</option>
          </select>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium border-b border-[var(--border)] pb-2">Lecture</h2>

        <div>
          <label className="block text-sm font-medium mb-2">Traduction par défaut</label>
          <select
            className="w-full p-2 rounded border border-[var(--border)] bg-[var(--bg-secondary)]"
            value={settings.defaultTranslation}
            onChange={(e) => updateSettings({ defaultTranslation: e.target.value })}
          >
            <option value="lsg">Louis Segond 1910</option>
          </select>
        </div>

        <label className="flex items-center gap-3 p-3 rounded border border-[var(--border)] bg-[var(--bg-secondary)] cursor-pointer">
          <input
            type="checkbox"
            checked={settings.immersiveMode}
            onChange={(e) => updateSettings({ immersiveMode: e.target.checked })}
            className="w-5 h-5 text-[var(--accent)] rounded focus:ring-[var(--accent)]"
          />
          <div>
            <div className="font-medium">Mode Immersif</div>
            <div className="text-xs text-[var(--text-secondary)]">Masquer la navigation pendant la lecture</div>
          </div>
        </label>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium border-b border-[var(--border)] pb-2">Données</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="secondary" onClick={handleExport} className="flex-1">Exporter mes données</Button>
          <label className="flex-1">
            <Button variant="secondary" className="w-full pointer-events-none">Importer des données</Button>
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
        </div>
        <div className="pt-4">
          <Button variant="danger" fullWidth onClick={handleClearData}>Réinitialiser l'application</Button>
        </div>
      </section>

      <div className="text-center text-sm text-[var(--text-secondary)] pt-8">
        Omed Scripture v1.0.0
      </div>
    </div>
  );
};
