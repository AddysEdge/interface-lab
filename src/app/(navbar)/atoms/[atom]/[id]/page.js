// Modified for InterfaceLab from Atomox by cosmoart (https://github.com/cosmoart/Atomox), Apache-2.0. See NOTICE.
import Element from '@/components/pages/Element'
import { Atoms } from '@/lib/conts'

export async function generateMetadata ({ params }) {
	const { atom } = await params
	const ato = Atoms.find(el => el.id === atom)

	return {
		title: `${ato.name} | Interface Lab`,
		description: `Interface Lab ${ato.name} component`
	}
}

export default async function Atom ({ params }) {
	const { id, atom } = await params
	return <Element id={id} elementId={atom} />
}