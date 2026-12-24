import { TercoCard } from "@/components/TercoCard";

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
				<section className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
					<section>
						Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus a esse minus
						eum laudantium necessitatibus cumque iste ipsam quis in! Corrupti quasi
						accusantium asperiores accusamus eos aliquid ullam excepturi expedita.
					</section>
					<TercoCard></TercoCard>
				</section>

				<section className="bg-[#EFECE6] p-5 px-6 py-8">
					<ul className="flex gap-2 justify-center">
						<li className="border-r-2 border-l-2 border-solid border-blue-200 p-4">
							Feito com oração
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4">
							Peças selecionadas
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4">
							Terços personalizados
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4">
							Processo 100% artesanal
						</li>
					</ul>
				</section>

				<section className="mb-5 p-5 px-6 py-14 grid grid-cols-4 gap-4 w-full">
					<TercoCard></TercoCard>
					<TercoCard></TercoCard>
					<TercoCard></TercoCard>
					<TercoCard></TercoCard>
				</section>

				<section className="mb-5 bg-[#EFECE6] px-6 py-14  ">
					<h1 className="text-center pb-2">Sobre nós</h1>
					<article>
						<p>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi quasi atque,
							possimus sed, cumque quis aliquam molestiae necessitatibus, odit distinctio
							reprehenderit ratione provident voluptates quae dolorem? At, illo dolor?
							Consequuntur.
						</p>
					</article>
				</section>

				<section className="mb-5 p-5 px-6 py-14">
					<h1 className="text-center pb-2">Detalhes sobre encomendas</h1>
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
