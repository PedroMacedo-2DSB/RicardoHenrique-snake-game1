import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
//

const CELL_SIZE = 20;
const GRID_SIZE = 15;

// posição inicial
const INITIAL_SNAKE = [{ x: 7, y: 7 }];

const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {

    const [snake, SetSnake] = useState(INITIAL_SNAKE);

    const [direction, SetDirection] = useState(INITIAL_DIRECTION);
    const [isGameOver, setIsGameOver] = useState(false);
    const moveInterval = useRef(null);
    function moveSnake() {
        setSnake(prev => {
            const newHead = {

                x: prev[0].x + direction.x,
                y: prev[0].y + direction.y
            };


            if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
                setIsGameOver(true);
                clearInterval(moveInterval.current); // parar o movimento da cobrinha
                // exibir alerta de fim de jogo
                Alert.alert("Fim de Jogo Meu Patrao", "Você Bateu na parede ou se mordeu!");
                return prev;
            };

            //criar uma nova array da cobrinha, com a nova cabeça
            const newSnake = [newHead, ...prev];
            //remover o último segmento da cobrinha
            newSnake.pop();
            //atualiza a cobrinha com a nova posição dela
            return newSnake;
        });

    };
    //criar o loop do jogo principal
    useEffect(() => {
        moveInterval.current = setInterval(() => {
            if (!isGameOver) moveSnake(); //move a snake
        }, 200); // se move a cada 200ms
        return () => clearInterval(moveInterval.current); // limpa o intervalo quando o componente é desmontado
    }, [direction])
};

const renderCell = (x, y) => {
    const isSnakeSegment = snake.some(segment => segment.x === x && segment.y === y);
    return (
        <View
            key={`${x}-${y}`}
            style={[styles.cell, isSnakeSegment && styles.snakeCell]}
        />
    );
}

const renderGrid = () => {
    let rows = [];
    //VARIAVEL   CONDIÇÃO  INCREMENTO
    for (let y = 0; y < GRID_SIZE; y++) {
        let row = [];
        for (let x = 0; x < GRID_SIZE; x++) {
            row.push(renderCell(x, y));
        }
        rows.push(<View key={y} style={styles.row}>{row}</View>);
    }
    return rows;
}