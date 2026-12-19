// Modified for InterfaceLab from Atomox by cosmoart (https://github.com/cosmoart/Atomox), Apache-2.0. See NOTICE.
import Element from '@/components/pages/Element'
import { Molecules } from '@/lib/conts'

export async function generateMetadata ({ params }) {
	const { molecule } = await params
	const mol = Molecules.find(el => el.id === molecule)

	return {
		title: `${mol.name} | Interface Lab`,
		description: `Interface Lab ${mol.name} component`
	}
}

export default async function Molecule ({ params }) {
	const { id, molecule } = await params
	return <Element id={id} elementId={molecule} />
}