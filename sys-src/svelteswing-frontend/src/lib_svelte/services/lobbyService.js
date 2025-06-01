export async function searchLobbies(filters) {
    try {
        const response = await fetch('/api/searchLobby', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // Sende nur den Namen unter dem Key 'filter'
            body: JSON.stringify({ filter: filters.name }) 
        });

        if (!response.ok) {
            throw new Error('Failed to fetch lobbies');
        }

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error searching lobbies:', error);
        throw error;
    }
}