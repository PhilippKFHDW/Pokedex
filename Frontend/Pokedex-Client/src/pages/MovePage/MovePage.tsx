import MoveCard from '../../components/MoveCard'
import useMovePageViewModel from './useMovePageViewModel'

const MovePage = () => {
    const vm = useMovePageViewModel();
  return (
    <MoveCard move={vm.move} back={vm.back} />
  )
}

export default MovePage