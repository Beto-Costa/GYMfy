
import React from 'react';
import { Button } from '@/components/ui/button';

const meals = [
  { meal: 'Café da Manhã', time: '07:00', foods: ['2 ovos mexidos', 'Aveia com banana', 'Café preto'], calories: 420 },
  { meal: 'Lanche da Manhã', time: '10:00', foods: ['Whey protein', 'Castanhas'], calories: 180 },
  { meal: 'Almoço', time: '12:30', foods: ['Peito de frango grelhado', 'Arroz integral', 'Brócolis', 'Salada'], calories: 650 },
  { meal: 'Lanche da Tarde', time: '15:30', foods: ['Iogurte grego', 'Frutas vermelhas'], calories: 200 },
  { meal: 'Jantar', time: '19:00', foods: ['Salmão grelhado', 'Batata doce', 'Aspargos'], calories: 580 }
];

export const AlunoDietaTab = ({ handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Meu Plano Nutricional
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 xl:col-span-2">
          <div className="space-y-6">
            {meals.map((meal, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">{meal.meal}</h4>
                    <p className="text-sm text-muted-foreground">{meal.time}</p>
                  </div>
                  <span className="text-sm font-medium text-primary">{meal.calories} kcal</span>
                </div>
                <ul className="space-y-1">
                  {meal.foods.map((food, foodIndex) => (
                    <li key={foodIndex} className="text-sm text-muted-foreground">
                      • {food}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-3 xl:col-span-1">
          <div className="gymfy-card rounded-lg p-4 sm:p-6">
            <h4 className="font-semibold text-foreground mb-4">
              Meta Diária
            </h4>
            <div className="text-center mb-4">
              <div className="relative w-24 h-24 mx-auto">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-secondary" />
                  <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={`${2 * Math.PI * 40}`} strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.84)}`} className="text-primary" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-foreground">84%</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">1.850 / 2.200 kcal</p>
            </div>
          </div>

          <div className="gymfy-card rounded-lg p-4 sm:p-6">
            <h4 className="font-semibold text-foreground mb-4">
              Macronutrientes
            </h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-muted-foreground">Proteínas</span><span className="font-medium text-foreground">120g / 140g</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '86%' }}></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-muted-foreground">Carboidratos</span><span className="font-medium text-foreground">180g / 220g</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '82%' }}></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-muted-foreground">Gorduras</span><span className="font-medium text-foreground">65g / 75g</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '87%' }}></div></div>
              </div>
            </div>
          </div>

          <div className="gymfy-card rounded-lg p-4 sm:p-6">
            <h4 className="font-semibold text-foreground mb-4">
              Hidratação
            </h4>
            <div className="text-center">
              <div className="flex justify-center space-x-1 mb-3">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className={`w-4 h-6 rounded-full ${i < 6 ? 'bg-primary' : 'bg-secondary'}`} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">6 / 8 copos (1.5L / 2L)</p>
              <Button onClick={() => handleFeatureClick('add-water')} size="sm" className="gymfy-button mt-3">+ Adicionar Copo</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};