interface Card{
   titulo: string,
   descricao: string,
   id?: string,
}

export function SecaoCard({titulo, descricao, id}: Card) {
	return (
		<section id={id} className="mb-5 p-5 px-6 py-14 scroll-mt-4">
			<h1 className="text-center pb-2 text-2xl">{titulo}</h1>
			<article className=" flex flex-col items-center">
				<p className="text-center">{descricao}</p>
				<div>
					<p>
						Entre em contato pelo nosso{" "}
						<a
							href="https://www.instagram.com/atelie.tercos"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Instagram do Ateliê"
							className="inline-flex items-center justify-center w-10 h-10 rounded-full  text-[#1F1B18] hover:bg-[#2c2128] hover:text-[#FAF8F5] transition-colors"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.75"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="w-4 h-4"
							>
								<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
								<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
								<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
							</svg>
						</a>{" "}
						Instagram, ou clicando no icone flutuante do WhatsApp
					</p>
				</div>
			</article>
		</section>
	);
}
