const instructor = {
    id: 101,
    fname: "Mahmoud",
    role: "Fronht-end Developer",
    skills: ["HTML", "CSS", "JavaScript"],
    isAvailable: true,
    socials: {
        github: "dev_mahmoud",
        linkedIn: "mahmoud_d"
    }
}


for (const [key, value] of Object.entries(instructor)) {
    console.log(key + " : " + value);
}