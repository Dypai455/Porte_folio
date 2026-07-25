import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollProgressService } from '../../services/scroll-progress.service';

@Component({
  selector: 'app-hub-bar',
  imports: [CommonModule],
  templateUrl: './hub-bar.html',
  styleUrl: './hub-bar.css',
})
export class HubBar {
  @Input() currentChapter = 0;
  @Input() currentLabel = 'NOUVELLE PARTIE';

  constructor(public scroll: ScrollProgressService) {}
}
