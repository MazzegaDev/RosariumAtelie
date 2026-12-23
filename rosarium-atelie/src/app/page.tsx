import Image from "next/image";

export default function Home() {
	return (
		<div className="min-h-dvh flex flex-col ">
			<header className=" bg-[#FAF8F5] flex gap-5 justify-between p-2 px-91 py-4">
				<h1>Rosarium Celestis Atelie</h1>

				<nav>
					<ul className="flex gap-5">
						<li>Sobre-nós</li>
						<li>Alguns de nossos produtos</li>
						<li>Encomendas</li>
						<li>Entre em contato</li>
					</ul>
				</nav>
			</header>

			<main className="bg-blue-200 flex-1 pt-5">
				<section className="p-5 px-6 py-20">
					<h1>Hero</h1>
					<article>
						<p>Produto da seção hero</p>
					</article>
				</section>

				<section className="bg-[#EFECE6] p-5 px-6 py-8">
					<ul className="flex gap-2 justify-center">
						<li className="border-r-2 border-l-2 border-solid border-blue-200 p-4">
							Feito com verdadeiro carrinho
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4">
							Peças selecionadas
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4">
							Terços com sua personalidade
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4">
							Processo 100% artesanal
						</li>
					</ul>
				</section>

				<section className="mb-5 p-5 px-6 py-14">
					<h1>Mostrar alguns produtos aqui</h1>
					<article>
						<p>Produtos</p>
					</article>
				</section>

				<section className="mb-5 bg-[#EFECE6] px-6 py-14  ">
					<h1>Sobre nós</h1>
					<article>
						<p>texto explicando oque somos e oque fazemos</p>
					</article>
				</section>

				<section className="mb-5 p-5 px-6 py-14">
					<h1>Detalhes sobre encomendas</h1>
					<article>
						<p>explicar sobre como funciona a manufatura dos produtos</p>
					</article>
				</section>
			</main>
			{/* Aqui tem o espaço mt grande */}
			<footer className=" bg-[#FAF8F5] px-6 py-6">
				<h1>Rodape</h1>
			</footer>
		</div>
	);
}
