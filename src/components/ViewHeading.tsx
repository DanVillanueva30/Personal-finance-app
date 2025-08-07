
type ViewHeadingProps = {
    title: string;
}

export default function ViewHeading({title} : ViewHeadingProps) {
    return (
        <h1 className="font-bold text-3xl">{title}</h1>
    )
}
