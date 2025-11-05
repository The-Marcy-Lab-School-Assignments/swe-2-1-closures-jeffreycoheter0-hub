// Feel free to use this space if you want!
// const makeAnimal = (name, species, sound) => {
//     const animal = {
//         name: name,
//         species: species,
//         makeNoise() { // removed the arrow function
//             console.log(`${this.name} the ${this.species} says ${sound}`)
//         }
//     }
//     return animal;
// }

// const betty = makeAnimal('betty', 'cat', 'meow');
// betty.makeNoise(); // betty the cat says meow

// const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
// bugs.makeNoise(); // bugs the bunny says whatsup doc


const makeIdFunc = () => {
    let count = 0;
    const counter = () => {
        count++;
        console.log(count);
    }
    return counter
};
const getId1 = makeIdFunc();
getId1();
getId1();
getId1();
