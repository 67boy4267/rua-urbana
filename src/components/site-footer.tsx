import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:px-6">
        <div>
          <p className="font-display text-5xl uppercase text-lime sm:text-7xl">67 wear</p>
          <p className="mt-3 max-w-md text-paper/80">
            Roupa de rua feita pra quem gosta de cor, barulho e rolê.
          </p>
        </div>
        <nav className="flex flex-col gap-2 font-bold uppercase">
          <Link to="/" className="hover:text-primary">
            Início
          </Link>
          <Link to="/loja" className="hover:text-primary">
            Loja
          </Link>
        </nav>
      </div>
      <p className="border-t border-paper/20 px-4 py-4 text-center text-sm text-paper/60">
        © 67 wear. Todos os direitos reservados.
      </p>
    </footer>
  );
}
