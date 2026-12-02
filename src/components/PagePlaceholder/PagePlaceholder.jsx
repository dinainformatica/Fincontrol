import './PagePlaceholder.css';

function PagePlaceholder({ title, description, icon: Icon }) {
    return (
        <section className="placeholder-page">

            <div className="placeholder-heading">
                <h1>{title}</h1>
                <p>{description}</p>
            </div>

            <div className="placeholder-card">

                <div className="placeholder-icon">
                    <Icon size={32} />
                </div>

                <h2>{title}</h2>

                <p>Esta página está em desenvolvimento.</p>
            </div>
        </section>
    )
}

export default PagePlaceholder