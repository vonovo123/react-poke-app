import React, { useEffect, useRef } from 'react'
import DamageRelations from '../pages/DetailPage/DamageRelations'
import type { DamageRelationType } from '../types/DamageRelationOfPokemon';

export interface DamageModalProps {
    damages: DamageRelationType[];
    setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const DamageModal = ({damages, setIsModalOpen}: DamageModalProps) => {
    const ref = useRef<HTMLDivElement>(null);
     
    
    //훅 분리 가능
    useEffect(()=>{
            const listener = (e: MouseEvent) => {
                //modal in
                if(!ref.current || ref.current.contains(e.target as Node)) return;
                //modal out
                setIsModalOpen(false)
            }
            document.addEventListener('mousedown', listener)
            return () => {
                document.removeEventListener('mousedown', listener);
            }
    },[ref])
           
     return (
     <div
            className='flex items-center justify-center z-40 fixed left-0 bottom-0 w-full h-full bg-gray-800'
        >
            <div ref={ref} className='modal bg-white rounded-lg w-1/2' >
                <div className='flex flex-col items-start p-4'>
                    <div className='flex items-center w-full justify-between'>

                        <div className='text-gray-900 font-medium text-lg'>
                            데미지 관계
                        </div>
                        <span
                            onClick={() => setIsModalOpen(false)}
                            className='text-gray-900 font-medium text-lg cursor-pointer'>
                            X
                        </span>

                    </div>
                    <DamageRelations
                        damages={damages}
                    />

                </div>
            </div>
        </div>
  )
}

export default DamageModal