import React from 'react'
import { Container, Box, Grid, Stack, Typography } from '@mui/material';
import './Cards.css'

function Cards() {

    const cardsData = [
        {img:"https://rickandmortyapi.com/api/character/avatar/31.jpeg", title: "Baby Wizard", status: "Dead - Alien", loc: "Earth (Replacement Dimension)", seen: "Total Rickall" },
        {img:"https://rickandmortyapi.com/api/character/avatar/389.jpeg", title: "Zeta Alpha Rick", status: "Dead - Human", loc: "Rick's Memories", seen: "Close Rick-counters of the Rick Kind" },
        {img:"https://rickandmortyapi.com/api/character/avatar/514.jpeg", title: "Public Opinion Judge", status: "Alive - Human", loc: "Earth (Replacement Dimension)", seen: "Edge of Tomorty: Rick, Die, Rickpeat" },
        {img:"https://rickandmortyapi.com/api/character/avatar/759.jpeg", title: "Turkey Morty", status: "Alive - Animal", loc: "Earth (Replacement Dimension)", seen: "Rick & Morty's Thanksploitation Spectacular" },
        {img:"https://rickandmortyapi.com/api/character/avatar/808.jpeg", title: "Crow Scare", status: "Alive - Humanoid", loc: "Rick and Two Crows Planet", seen: "Rickmurai Jack" },
        {img:"https://rickandmortyapi.com/api/character/avatar/823.jpeg", title: "Young Beth", status: "unknown - Human", loc: "Earth (Unknown dimension)", seen: "Rickmurai Jack" },
    ]

    return (
        <>
            <Box className='cards' sx={{ bgcolor: 'rgb(39, 43, 51)'}}>
                <Container maxWidth="xl">
                    <Box>
                        <Grid container rowSpacing={3} columnSpacing={{ xs: 1, sm: 2,md:4}}>
                            {cardsData.map((item, index) => (
                                <Grid item key={index} size={{ xs: 12, xl:6 }}>
                                    <Box className='card_box'>
                                        <Stack spacing={2} direction={{ xs: "column", sm: "row" }}>
                                            <Box>
                                                <img src={item.img} alt="" className='card_img' />
                                            </Box>
                                            <Box sx={{ display: 'flex', alignContent: 'center', alignItems: 'center', color: 'white' }}>
                                                <Stack spacing={2} sx={{pl:{xs:2,sm:0}}}>
                                                    <Box>
                                                        <Typography variant='h4' sx={{ fontSize: '1.5rem', fontWeight: 'bold' }} >
                                                            <a href="">{item.title}</a>
                                                        </Typography>
                                                        <Typography variant='h6' sx={{ fontSize: 16 }} >
                                                            {item.status}
                                                        </Typography>
                                                    </Box>
                                                    <Box>
                                                        <Typography variant='h6' sx={{ fontSize: 16, color: 'rgb(158, 158, 158)' }} >
                                                            Last known location:
                                                        </Typography>
                                                        <Typography variant='h6' sx={{ fontSize: 18, color: 'rgb(245, 245, 245)' }}  >
                                                            <a href="">{item.loc}</a>
                                                        </Typography>
                                                    </Box>
                                                    <Box>
                                                        <Typography variant='h6' sx={{ fontSize: 16, color: 'rgb(158, 158, 158)' }} >
                                                            First Seen in:
                                                        </Typography>
                                                        <Typography variant='h6' sx={{ fontSize: 18, color: 'rgb(245, 245, 245)' }} >
                                                            <a href="">{item.seen}</a>
                                                        </Typography>
                                                    </Box>
                                                </Stack>
                                            </Box>
                                        </Stack>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Container>
            </Box>
        </>
    )
}

export default Cards
