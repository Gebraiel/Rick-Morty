import React, { useEffect, useState } from 'react'
import CharacterCard from './CharacterCard'
import { useQuery } from '@apollo/client/react'
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

export default function CharacterList({characters,loading,error}) {
    if(loading)
        return <Loader/>    
    if(error)
        return <ErrorMessage message={error.message}/>
    return (
    <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4">
                {
                    characters.length > 0 
                    ? 
                    characters.map((character)=> <CharacterCard key={character.id} character = { character}/>)
                    :
                    <ErrorMessage message={"No Characters Found"}/>
                }
        </div>
    )
}
