import { TercoCard } from "@/components/TercoCard";
import { SecaoCard } from "@/components/SecaoCard";

export default async function Home() {
	
	async function getRenderedAt() {
		"use cache"

		return new Date().getFullYear();
	}

	const anoAtual = await getRenderedAt()
	
	return (
		<div className="min-h-dvh flex flex-col">
			<header className=" bg-[#FAF8F5] flex gap-5 justify-between p-2 px-91 py-4">
				<h1 className="text-2xl">Rosarium Celestis Atelie</h1>

				<nav>
					<ul className="flex gap-5">
						<li>
							<a href="#sobre-nos">Sobre-nós</a>
						</li>
						<li>
							<a href="#produtos">Alguns de nossos produtos</a>
						</li>
						<li>
							<a href="#encomendas">Encomendas</a>
						</li>
						<li>
							<a href="#contato">Entre em contato</a>
						</li>
					</ul>
				</nav>
			</header>

			<main className="bg-blue-200 flex-1 pt-5">
				<section className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
					<section>
						<p className="text-3xl">
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus a esse
							minus eum laudantium necessitatibus cumque iste ipsam quis in! Corrupti quasi
							accusantium asperiores accusamus eos aliquid ullam excepturi expedita.
						</p>
					</section>
					<TercoCard></TercoCard>
				</section>

				<section className="bg-[#FAF8F5] p-5 px-6 py-8">
					<ul className="flex gap-2 justify-center">
						<li
							className="border-r-2 border-l-2 border-solid border-blue-200 p-4
						 transition-transform duration-300 ease-in-out hover:scale-110"
						>
							Feito com oração
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4 transition-transform duration-300 ease-in-out hover:scale-110">
							Peças selecionadas
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4 transition-transform duration-300 ease-in-out hover:scale-110">
							Terços personalizados
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4 transition-transform duration-300 ease-in-out hover:scale-110">
							Processo 100% artesanal
						</li>
					</ul>
				</section>

				<section
					id="produtos"
					className="mb-5 p-5 px-6 py-14 grid grid-cols-4 gap-4 w-full scroll-mt-4"
				>
					<h1 className="col-span-full text-center text-2xl pb-2">
						Confira alguns de nossos produtos
					</h1>
					<TercoCard></TercoCard>
					<TercoCard></TercoCard>
					<TercoCard></TercoCard>
					<TercoCard></TercoCard>
				</section>

				<section id="sobre-nos" className="mb-5 bg-[#FAF8F5] px-6 py-14 scroll-mt-4">
					<h1 className="text-center pb-2 text-2xl">Sobre nós</h1>
					<article>
						<p className="text-center">
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi quasi atque,
							possimus sed, cumque quis aliquam molestiae necessitatibus, odit distinctio
							reprehenderit ratione provident voluptates quae dolorem? At, illo dolor?
							Consequuntur.
						</p>
					</article>
				</section>

				<section id="encomendas" className="mb-5 p-5 px-6 py-14 scroll-mt-4">
					<h1 className="text-center pb-2 text-2xl">Detalhes sobre encomendas</h1>
					<article>
						<p className="text-center">
							Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint doloremque
							nobis, natus vero amet id aperiam iste similique quia dicta harum aliquid quasi
							corrupti fugiat fugit. Eius numquam suscipit quae?
						</p>
					</article>
				</section>

				<SecaoCard
					titulo="Contato"
					id="contato"
					descricao="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint doloremque
							nobis, natus vero amet id aperiam iste similique quia dicta harum aliquid quasi
							corrupti fugiat fugit. Eius numquam suscipit quae?"
				></SecaoCard>
			</main>

			<footer className=" bg-[#FAF8F5] px-6 py-6">
				<div className="flex justify-between px-91 py-4">
					<p>©{anoAtual} Rosarium Celestis Atelie. Todos os direitos reservados</p>

					<div className="">
						<span>
							Desenvolvido por {""}
							<a
								href="https://www.linkedin.com/in/mazzegadev"
								target="_blank"
								rel="noopener noreferrer"
								className="font-semibold text-gray-900 hover:underline transition-colors"
							>
								Guilherme Mazzega
							</a>
						</span>
					</div>
				</div>
			</footer>
		</div>
	);
}
