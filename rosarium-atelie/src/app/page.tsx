import { TercoCard } from "@/components/TercoCard";
import { SecaoCard } from "@/components/SecaoCard";

export default async function Home() {
	async function getRenderedAt() {
		"use cache";

		return new Date().getFullYear();
	}

	const anoAtual = await getRenderedAt();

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
						 transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#EFECE6]"
						>
							Feito com oração
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4 transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#EFECE6]">
							Peças selecionadas
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4 transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#EFECE6]">
							Terços personalizados
						</li>
						<li className="border-r-2 border-solid border-blue-200 p-4 transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#EFECE6]">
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
					descricao="Seja para encomendar um terço personalizado para uma celebração especial, tirar dúvidas sobre materiais, estamos aqui para ouvir você. Cada peça é tecida com devoção e carinho."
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
				<a
					href="https://wa.me/5518997773776?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informações sobre seus terços."
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Fale conosco pelo WhatsApp"
					className="fixed bottom-6 right-6 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#20ba5a]"
				>
					<svg viewBox="0 0 32 32" className="h-8 w-8 fill-current">
						<path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.544-1.716a12.746 12.746 0 0 0 6.26 1.636h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2zm0 23.36h-.004a10.63 10.63 0 0 1-5.418-1.484l-.388-.23-4.026 1.056 1.074-3.926-.252-.402a10.618 10.618 0 0 1-1.63-5.654c0-5.868 4.774-10.64 10.644-10.64 2.842 0 5.514 1.108 7.522 3.118a10.573 10.573 0 0 1 3.116 7.526c0 5.868-4.774 10.636-10.638 10.636zm5.836-7.968c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.824 1.04-1.01 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.852.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.212 2.256 3.444 5.464 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.892-.774 2.158-1.52.266-.748.266-1.388.186-1.52-.08-.134-.292-.214-.612-.374z" />
					</svg>
				</a>
			</footer>
		</div>
	);
}
