interface ChildButtonProps {
    bg: string;
    updateBackground: (color: string) => void
}
const ChildButton = ({bg, updateBackground }: ChildButtonProps) => {
   
    return (
        <button onClick={ () => updateBackground(bg)} className="rounded">Change Color</button>
    )
}

export default ChildButton