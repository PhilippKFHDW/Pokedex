import { useNavigate } from "react-router-dom"

const useSearch = () => {
    const navigate = useNavigate();

    return async (
        input: string
    ) => {
        navigate("/pokemon", {state: input});
    }
}

export default useSearch