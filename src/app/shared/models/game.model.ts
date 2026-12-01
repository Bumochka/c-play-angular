export class Game {
  constructor(
    public title: string,
    public genre: 'sim' | 'adventure' | 'puzzle',
    public genreLabel: string,
    public price: number,
    public image: string,
    public description: string,
    public id?: number,
  ) {}
}
