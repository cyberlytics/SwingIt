

export function getMapsHandler(req, res) {

    // load template maps (only for testing)
    let maps = [{
                id: "1",
                name: "Coconut Cove"
            },{
                id: "2",
                name: "Dragons Lair"
            },{
                id: "3",
                name: "Cactus Oasis"
            },]

    return res.status(200).json({ maps });
    
}
