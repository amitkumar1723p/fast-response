import notifee from '@notifee/react-native';

export default async function createChannels() {
    await notifee.createChannel({
        id: 'requests',
        name: 'Connection Requests',
        importance: notifee.AndroidImportance.HIGH,
    });
}