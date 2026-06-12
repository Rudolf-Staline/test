import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettingsStore } from '@/hooks/useSettingsStore';
import { Button } from '@/components/ui/Button';

export const Onboarding = () => {
  const { settings, updateSettings, completeOnboarding } = useSettingsStore();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      completeOnboarding();
      navigate('/');
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[var(--bg-primary)]">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-serif text-[var(--text-primary)]">Omed Scripture</h1>
          <p className="mt-2 text-[var(--text-secondary)]">Étude et méditation biblique</p>
        </div>

        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-medium">Choisissez votre thème</h2>
            <div className="grid grid-cols-3 gap-3">
              {(['light', 'sepia', 'dark'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => updateSettings({ theme })}
                  className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 ${
                    settings.theme === theme ? 'border-[var(--accent)] bg-[var(--bg-secondary)]' : 'border-[var(--border)]'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full ${
                    theme === 'light' ? 'bg-white border' :
                    theme === 'sepia' ? 'bg-[#F4ECD8]' : 'bg-[#121418]'
                  }`} />
                  <span className="capitalize text-sm">{theme === 'light' ? 'Clair' : theme === 'sepia' ? 'Sépia' : 'Sombre'}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-medium">Taille du texte</h2>
            <div className="space-y-3">
              {(['small', 'medium', 'large', 'xlarge'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => updateSettings({ fontSize: size })}
                  className={`w-full p-4 rounded-lg border flex items-center justify-between ${
                    settings.fontSize === size ? 'border-[var(--accent)] bg-[var(--bg-secondary)]' : 'border-[var(--border)]'
                  }`}
                >
                  <span className={`
                    ${size === 'small' ? 'text-sm' : ''}
                    ${size === 'medium' ? 'text-base' : ''}
                    ${size === 'large' ? 'text-lg' : ''}
                    ${size === 'xlarge' ? 'text-xl' : ''}
                  `}>
                    Au commencement, Dieu créa...
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-medium">Traduction préférée</h2>
            <div className="space-y-3">
              <button
                onClick={() => updateSettings({ defaultTranslation: 'lsg' })}
                className={`w-full p-4 rounded-lg border text-left ${
                  settings.defaultTranslation === 'lsg' ? 'border-[var(--accent)] bg-[var(--bg-secondary)]' : 'border-[var(--border)]'
                }`}
              >
                <div className="font-medium">Louis Segond 1910</div>
                <div className="text-sm text-[var(--text-secondary)]">Domaine public (Français)</div>
              </button>
              {/* Future translations could be added here */}
            </div>
          </div>
        )}

        <div className="flex gap-4 pt-8">
          <Button variant="ghost" onClick={handleSkip} className="flex-1">
            Passer
          </Button>
          <Button onClick={handleNext} className="flex-1">
            {step === 3 ? 'Commencer' : 'Suivant'}
          </Button>
        </div>
      </div>
    </div>
  );
};
