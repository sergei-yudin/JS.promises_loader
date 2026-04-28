import GameSaving from '../src/GameSaving.js';
import GameSavingLoader from '../src/GameSavingLoader.js';
import json from '../src/parser.js';
import read from '../src/reader.js';

test('read должен возвращать ArrayBuffer', async () => {
    const buffer = await read();

    expect(buffer).toBeInstanceOf(ArrayBuffer);
});

test('json должен преобразовывать ArrayBuffer в строку', async () => {
    const buffer = await read();
    const result = await json(buffer);

    expect(result).toBe('{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}');
});

test('GameSaving должен создавать объект сохранения', () => {
    const data = {
        id: 9,
        created: 1546300800,
        userInfo: {
            id: 1,
            name: 'Hitman',
            level: 10,
            points: 2000,
        },
    };

    const saving = new GameSaving(data);

    expect(saving).toEqual(data);
});

test('GameSavingLoader.load должен возвращать Promise с объектом GameSaving', async () => {
    const saving = await GameSavingLoader.load();

    expect(saving).toBeInstanceOf(GameSaving);
    expect(saving).toEqual({
        id: 9,
        created: 1546300800,
        userInfo: {
            id: 1,
            name: 'Hitman',
            level: 10,
            points: 2000,
        },
    });
});