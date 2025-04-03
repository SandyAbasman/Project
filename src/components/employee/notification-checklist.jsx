

const CheckListItem = ({ text }) => {
    return (
        <div className="flex items-start gap-3 mb-4 last:mb-0">
            <div className="flex-shrink-0 mt-0.5">
                <img
                    src="/images/checkbox.svg"
                    alt="check"
                    className="mt-[0.25rem] h-[1rem] w-[1rem]"
                />
            </div>
            <div className="text-neutral-40">{text}</div>
        </div>
    )
}


const CheckListSection = ({ title, items, className = "" }) => {
    return (
        <div className={`bg-white rounded-xl p-4 ${className}`}>
            <h2 className="text-xl font-medium text-primary-10 mb-4">{title}</h2>
            <div>
                {Array.isArray(items) ? (
                    items.map((item, index) => <CheckListItem key={index} text={item} />)
                ) : (
                    <CheckListItem text={items} />
                )}
            </div>
        </div>
    );
};


export default CheckListSection

