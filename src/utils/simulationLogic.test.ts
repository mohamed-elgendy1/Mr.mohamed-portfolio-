import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OBJECT_TO_ROOM,
  ROOM_ADJACENCY,
  SIM_ROOM_ORDER,
  SIM_ROOMS,
  areRoomsDirectlyConnected,
  clampFocalOrigin,
  computeParallaxTilt,
  findDoorTowardRoom,
  findRoomPath,
  getRoomTransitionVector,
  isPointInHitRect,
} from './simulationLogic';

test('all 5 first-person rooms have valid doorways, night images, and symmetric adjacency', () => {
  assert.equal(SIM_ROOM_ORDER.length, 5);
  assert.equal(SIM_ROOMS.hub.doors.length, 4);
  for (const id of SIM_ROOM_ORDER) {
    const room = SIM_ROOMS[id];
    assert.ok(room.nightImage.length > 0, `${id} must have a nightImage`);
    assert.ok(room.doors.length >= 1, `${id} must have a doorway`);
    for (const door of room.doors) {
      assert.ok(SIM_ROOMS[door.targetRoom], `Invalid targetRoom ${door.targetRoom}`);
      assert.ok(
        ROOM_ADJACENCY[id].includes(door.targetRoom),
        `Door ${door.id} must match ROOM_ADJACENCY`
      );
      assert.ok(
        ROOM_ADJACENCY[door.targetRoom].includes(id),
        `Adjacency must be symmetric for ${id} <-> ${door.targetRoom}`
      );
      assert.ok(door.hitbox.width > 0 && door.hitbox.height > 0);
    }
    for (const st of room.stations) {
      if (!st.interaction || st.interaction === 'overlay') {
        assert.equal(OBJECT_TO_ROOM[st.objectId], id);
      } else {
        assert.ok(st.interaction.length > 0, `Station ${st.id} must declare interaction`);
      }
    }
  }
});

test('side rooms connect solely through the central lounge via physically valid paths', () => {
  assert.equal(areRoomsDirectlyConnected('hub', 'math'), true);
  assert.equal(areRoomsDirectlyConnected('math', 'hub'), true);
  assert.equal(areRoomsDirectlyConnected('math', 'tech'), false);
  assert.equal(areRoomsDirectlyConnected('design', 'library'), false);
  assert.deepEqual(findRoomPath('math', 'tech'), ['math', 'hub', 'tech']);
  assert.deepEqual(findRoomPath('design', 'library'), ['design', 'hub', 'library']);
  assert.deepEqual(findRoomPath('hub', 'library'), ['hub', 'library']);
  assert.deepEqual(findRoomPath('tech', 'tech'), ['tech']);
});

test('computeParallaxTilt clamps inputs and reverses camera shift naturally', () => {
  const center = computeParallaxTilt(0, 0);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.translateX, 0);
  assert.equal(center.translateY, 0);

  const farRight = computeParallaxTilt(5, -5, 4, 2, 1.5);
  assert.equal(farRight.rotateY, 4);
  assert.equal(farRight.rotateX, 2);
  assert.equal(farRight.translateX, -1.5);
});

test('clampFocalOrigin protects doorway zoom origins from extreme edges', () => {
  assert.deepEqual(clampFocalOrigin({ x: 2, y: 99 }), { x: 10, y: 85 });
  assert.deepEqual(clampFocalOrigin({ x: 50, y: 40 }), { x: 50, y: 40 });
});

test('findDoorTowardRoom guides visitors accurately from lounge or side rooms', () => {
  assert.equal(findDoorTowardRoom('hub', 'hub'), null);
  assert.equal(findDoorTowardRoom('hub', 'math'), 'hub-to-math');
  assert.equal(findDoorTowardRoom('hub', 'library'), 'hub-to-library');
  assert.equal(findDoorTowardRoom('math', 'tech'), 'math-to-hub');
});

test('isPointInHitRect checks doorway and object bounding areas accurately', () => {
  const rect = { left: 30, top: 30, width: 40, height: 40 };
  assert.equal(isPointInHitRect({ x: 50, y: 50 }, rect), true);
  assert.equal(isPointInHitRect({ x: 29, y: 50 }, rect), false);
});

test('getRoomTransitionVector gives unit compass vectors that reverse cleanly', () => {
  const toMath = getRoomTransitionVector('hub', 'math');
  const fromMath = getRoomTransitionVector('math', 'hub');
  assert.ok(toMath.x < -0.99);
  assert.ok(fromMath.x > 0.99);
  assert.ok(Math.abs(toMath.x + fromMath.x) < 1e-6);
  assert.deepEqual(getRoomTransitionVector('hub', 'hub'), { x: 0, y: 0 });
});
