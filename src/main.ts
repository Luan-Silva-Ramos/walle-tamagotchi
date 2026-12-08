/** Ponto de entrada: cria a Facade, liga os botões a ela e dá a partida. */
import './style.css';
import { WallEAppFacade } from './patterns/9-facade/WallEAppFacade';
import { ligarControles } from './ui/controles';

const app = new WallEAppFacade(document);
ligarControles(document, app);
app.iniciar();
