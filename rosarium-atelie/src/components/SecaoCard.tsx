interface Card{
   titulo: string,
   descricao: string,
   id?: string,
}

export function SecaoCard({titulo, descricao, id}: Card) {
	return (
		<section id={id} className="mb-5 p-5 px-6 py-14 scroll-mt-4">
			<h1 className="text-center pb-2 text-2xl">{titulo}</h1>
			<article>
				<p className="text-center">
               {descricao}
				</p>
			</article>
		</section>
	);
}
