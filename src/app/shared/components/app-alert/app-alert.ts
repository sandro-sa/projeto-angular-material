import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export type AlertType = 'success' | 'error' | 'warning' | 'info'

@Component({
  selector: 'app-app-alert',
  imports: [
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './app-alert.html',
  styleUrl: './app-alert.scss',
})
export class AppAlert {

  @Input() type: AlertType = 'info';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() closable: boolean = true;

  @Output() closed = new EventEmitter<void>();

  visible = true;

  get icon(): string {
    switch (this.type) {
      case 'success':
        return 'check_cicle';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      default:
        return 'info';
    }
  }

  get role(): string {
    return this.type === 'error' ? 'alert' : 'status';
  }

  get ariaLive(): string {
    return this.type === 'error' ? 'assertive' : 'polite';
  }

  fechar() :void {
    this.visible = false;
    this.closed.emit();
  }

}
