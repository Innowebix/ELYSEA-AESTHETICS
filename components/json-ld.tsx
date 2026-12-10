interface Props {
    data: object | null | undefined;
}

export default function JsonLd({ data }: Props) {
    if (!data) return null;

    const serialized = JSON.stringify(data)
        .replace(/</g, "\\u003c");

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: serialized,
            }}
        />
    );
}
