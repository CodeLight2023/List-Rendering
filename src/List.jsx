function List() {
    const fruits = [
        {
            name: "Apple",
            calories: 95,
        },
        {
            name: "Banana",
            calories: 105,
        },
        {
            name: "Cherry",
            calories: 50,
        },
        {
            name: "Coconut",
            calories: 1500,
        },
        {
            name: "Elderberry",
            calories: 100
        }
    ]

    // fruits.push({
    //     name: "Fig",
    //     calories: 37,
    // })

    // fruits.sort((a, b) => a.calories - b.calories) // Arrange calories in ascending order
    // fruits.sort((a, b) => b.calories - a.calories) // Arrange calories in descending order
    // fruits.sort((a, b) => a.name.localeCompare(b.name)) // Arrange names in alphabetical order
    // fruits.sort((a, b) => b.name.localeCompare(a.name)) // Arrange names in reverse alphabetical order
    const lowCalFruits = fruits.filter(fruit => fruit.calories < 100) // Filter fruits with calories less than 100
    const highCalFruits = fruits.filter(fruit => fruit.calories > 100) // Filter fruits with calories greater than 100

    return (
        <>
            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>{fruit.name} - {fruit.calories} calories</li>
                ))}
            </ul>
            <ul>
                {lowCalFruits.map((lowCalFruit, index) => (
                    <li key={index}>{lowCalFruit.name} - {lowCalFruit.calories} calories</li>
                ))}
            </ul>
            <ul>
                {highCalFruits.map((highCalFruit, index) => (
                    <li key={index}>{highCalFruit.name} - {highCalFruit.calories} calories</li>
                ))}
            </ul>
        </>
    )
}

export default List