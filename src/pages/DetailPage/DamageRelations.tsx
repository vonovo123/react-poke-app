import React, { useEffect, useState } from 'react'
import Type from '../../components/Type';
import type { DamageRelationType, TypeReference } from '../../types/DamageRelationOfPokemon';
import type { DamageFromAndToType, DamageMultiplierLabel, DamagePokemonEntry, DamagePokemonFormType } from '../../types/DamagePokemonFormType';

export interface DamageRelationsProps {
    damages: DamageRelationType[];
}

const DamageRelations = ({damages}: DamageRelationsProps) => {
  const [damagePokemonForm, setDamagePokemonForm] = useState<DamagePokemonFormType>();
  
  const separateObjectBetweenToAndFrom = (damage: DamageRelationType): DamageFromAndToType => {
    const from = filterDamageRelations("_from", damage);
    const to = filterDamageRelations("_to", damage);
    return {from, to} as DamageFromAndToType;
  }

  const filterDamageRelations = (valueFilter: string, damage: DamageRelationType) => 
    Object.entries(damage).
    filter(([key, _value])=> key.includes(valueFilter)).
    reduce((acc, [key,value]) => {
        const keyWithValueFilterRemove = key.replace(valueFilter,"");
        return {...acc,[keyWithValueFilterRemove]:value}
    },{});

const postDamageValue = (props: DamageRelationType) => {
    return Object.entries(props)
    .reduce((acc, [key, value]) => {
        const valuesOfKeyName = {
            double_damage:'2x',
            half_damage:'1/2x',
            no_damage: '0x'
        }
        return {...acc, [key]:value.map(({name,url}: TypeReference) => {
            const keyName = key as keyof typeof valuesOfKeyName;

            return {damageValue : valuesOfKeyName[keyName], name,url}
        })}
    },{})
} 

const joinObjects = (props: DamageFromAndToType[], propKey: string) => {
    const key = propKey as keyof typeof props[0];
    const firstArrayValue = props[0][key];
    const secondArrayValue = props[1][key];
    return Object.entries(secondArrayValue as DamagePokemonFormType)
    .reduce((acc, [key,value]) => {
        const keyName = key as keyof DamagePokemonFormType;
        const concatedValue = firstArrayValue?.[keyName]?.concat(value);        
        return {...acc, [key]:concatedValue}
    },{})    
}
const joinDamageRelations = (props: DamageFromAndToType[]) : DamageFromAndToType => {
    return {
        from :joinObjects(props, 'from')
        ,to : joinObjects(props, 'to')
    }
}

const filterForUniqueValues = (value: DamagePokemonEntry[], dupValue: string) => {
    const initialValue: DamagePokemonEntry[] = [];
    return value.reduce((acc, cur) => {
        const {url, name} = cur;
        const filteredAcc = acc.filter((a) => {
            //console.log(`${a.name} : ${name}`)
            return a.name !== name
        });
        if(acc.length !== filteredAcc.length) {
            cur.damageValue = dupValue as DamageMultiplierLabel;
            return [...filteredAcc,cur]
        }
        return [...acc, cur];
    },initialValue)
}

const reduceDuplicateValues = (props: DamagePokemonFormType) => {
    const duplicateValues = {
        double_damage:'4x',
        half_damage:'1/4x',
        no_damage: '0x'
    }
    return Object.entries(props).reduce((acc, [key,value]) => 
        {
            const keyName = key as keyof typeof duplicateValues;
            return {...acc ,[key]:filterForUniqueValues(value, duplicateValues[keyName])}
        },{})
}

useEffect(()=>{
    const arrayDamage = damages.map((damage)=>separateObjectBetweenToAndFrom(damage)) as DamageFromAndToType[];
    let damageValue = null;
    if(arrayDamage.length === 2) {
        damageValue = reduceDuplicateValues(postDamageValue(joinDamageRelations(arrayDamage).from as DamageRelationType))
    } else {
       damageValue = postDamageValue(arrayDamage[0].from as DamageRelationType) 
    }
    setDamagePokemonForm(damageValue as DamagePokemonFormType)
},[damages])

return (
    <div className="flex flex-wrap gap-1 justify-center">
        {damagePokemonForm ? (
            Object.entries(damagePokemonForm).map(([key, value])=>{
                const valuesOfKeyName = {
                    double_damage : "Weak",
                    half_damage : 'Resistant',
                    no_damage : "Immune"
                }
                const keyName = key as keyof typeof valuesOfKeyName;
             return (
                <div key={keyName} >
                       <h3 className=" capitalize font-medium text-sm md:text-base 
                                                    text-slate-500 text-center">{valuesOfKeyName[keyName]}</h3> 
                            <div className="flex flex-wrap gap-1 justify-center">
                               {(value.length > 0 ? (value.map(({name,url,damageValue}: DamagePokemonEntry)=>{
                                return <Type
                                        type={name}
                                        key={url}
                                        damageValue={damageValue}
                                        />
                               })):<Type type={'none'} key={'none'} damageValue={'0x'} />)}  
                            </div>
                </div>
             ) 
            })
        ) : (
            <></>
        )}
    </div>
  )
}

export default DamageRelations