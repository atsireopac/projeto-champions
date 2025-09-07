import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] =[
    {
        id: 1, 
        name: "Lionel Messi",
        club: "Paris Saint-Germain",
        nationality: "Argentina",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 85,
            Shooting: 94,
            Passing: 91,
            Dribbling: 95,
            Defending: 38,
            Physical: 65,
        },
    },
    {
        id: 2, 
        name: "Cristiano Ronaldo",
        club: "Juventus",
        nationality: "Portugal",
        position: "Forward",
        statistics: {
            Overall: 94,
            Pace: 87,
            Shooting: 95,
            Passing: 93,
            Dribbling: 95,
            Defending: 40,
            Physical: 70,
        },
    },
    {
        id: 3, 
        name: "Neymar",
        club: "PSG",
        nationality: "Brazil",
        position: "Forward",
        statistics: {
            Overall: 92,
            Pace: 84,
            Shooting: 93,
            Passing: 90,
            Dribbling: 94,
            Defending: 39,
            Physical: 68,
        },
    },
    {
        id: 4, 
        name: "Kylian Mbappe",
        club: "PSG",
        nationality: "France",
        position: "Forward",
        statistics: {
            Overall: 92,
            Pace: 84,
            Shooting: 93,
            Passing: 90,
            Dribbling: 94,
            Defending: 39,
            Physical: 68,
        },
    }
    
];

export const findAllPlayers = async (): Promise<PlayerModel[]> =>{
    return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> =>{
    return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) =>{
    database.push(player);

};

export const deleteOnePlayer = async (id: number) =>{
    const index = database.findIndex((p) => p.id === id);
    
    if(index !== -1){
        database.splice(index, 1);
        return true;
    }
return false;
};

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel): Promise<PlayerModel>=>{

    //find player
    const playerIndex = database.findIndex( player => player.id === id);

    if(playerIndex !== -1){
        database[playerIndex].statistics = statistics;
    }

    return database[playerIndex];

};