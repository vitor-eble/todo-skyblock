import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarefa } from '../../models/tarefa';

import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faChevronDown,
  faChevronUp,
  faFire,
  faFish,
  faGem,
  faListCheck,
  faSeedling,
  faSkull,
  faStar
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  @Input() tarefa!: Tarefa;
  @Input() expandido = false;

  @Output() alternar = new EventEmitter<void>();
  @Output() subtarefaAlterada = new EventEmitter<{
    tarefaId: number;
    subtarefaId: number;
    completed: boolean;
  }>();

  iconChevronDown = faChevronDown;
  iconChevronUp = faChevronUp;

  private readonly iconesPorTipo: Record<string, IconDefinition> = {
    mining: faGem,
    fishing: faFish,
    farming: faSeedling,
    foraging: faSeedling,
    blaze: faFire,
    eman: faSkull,
    enderman: faSkull,
  };

  get icone(): IconDefinition {
    const tipo = (this.tarefa?.type ?? '')
      .toLowerCase()
      .trim()
      .replace(/[\s_-]/g, '');

    return this.iconesPorTipo[tipo] ?? faListCheck;
  }

  get totalSubtarefas(): number {
    return this.tarefa.subObjetivos?.length ?? 0;
  }

  get subTarefasConcluidas(): number {
    return this.tarefa.subObjetivos?.filter(
      subtarefa => subtarefa.completed
    ). length ?? 0
  }

  get progresso(): number {
    if (this.totalSubtarefas === 0) {
      return 0;
    }

    return (this.subTarefasConcluidas / this.totalSubtarefas) * 100;
  }

  alternarCard(): void {
    this.expandido = !this.expandido;
    // this.alternar.emit();
  }

  alternarSubtarefa(
    subtarefaId: number,
    completed: boolean
  ): void {
    const subtarefa = this.tarefa.subObjetivos.find(
      sub => sub.id === subtarefaId
    );

    if (!subtarefa) {
      return;
    }

    subtarefa.completed = completed;

    this.subtarefaAlterada.emit({
      tarefaId: this.tarefa.id,
      subtarefaId,
      completed
    });
  }


}
