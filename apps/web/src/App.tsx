import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import {
  Card,
  Button,
  Chip,
  TextInput,
  Skeleton,
  SkeletonText,
  SkeletonAvatar,
  SkeletonButton,
  CustomSlider,
  generateExpoSkeletonCode,
} from 'rn-skeleton-builder';
import { CodeBlock } from './components/CodeBlock';

type NodeType = 'text' | 'avatar' | 'button' | 'rect';

export default function App() {
  const [nodes, setNodes] = useState<{ type: NodeType; id: string }[]>([
    { type: 'avatar', id: 'n1' },
    { type: 'text', id: 'n2' },
    { type: 'rect', id: 'n3' },
    { type: 'button', id: 'n4' },
  ]);

  const [componentName, setComponentName] = useState('MySkeleton');
  const [radius, setRadius] = useState(10);
  const [rectH, setRectH] = useState(120);

  const code = useMemo(() => {
    const layout = nodes.map((n) => {
      switch (n.type) {
        case 'text':
          return { type: 'text' as const, lines: 3, lineHeight: 12, gap: 8 };
        case 'avatar':
          return { type: 'avatar' as const, size: 56 };
        case 'button':
          return { type: 'button' as const, width: 140, height: 40, radius: 8 };
        case 'rect':
          return { type: 'rect' as const, width: '100%', height: rectH, radius };
      }
    }) as any[];
    return generateExpoSkeletonCode(componentName, layout);
  }, [componentName, nodes, radius, rectH]);

  return (
    <ScrollView contentContainerStyle={styles.wrap}>
      <Text style={styles.h1}>React Native Skeleton Builder</Text>
      <View style={styles.columns}>
        <View style={styles.col}>
          <Card style={{ gap: 12 }}>
            <Text style={styles.sectionTitle}>Canvas Preview</Text>
            <View style={{ gap: 12 }}>
              {nodes.map((n) => {
                switch (n.type) {
                  case 'text':
                    return <SkeletonText key={n.id} />;
                  case 'avatar':
                    return <SkeletonAvatar key={n.id} size={56} />;
                  case 'button':
                    return <SkeletonButton key={n.id} width={140} height={40} radius={8} />;
                  case 'rect':
                    return <Skeleton key={n.id} height={rectH} radius={radius} />;
                }
              })}
            </View>
          </Card>

          <Card style={{ marginTop: 12, gap: 12 }}>
            <Text style={styles.sectionTitle}>Add Elements</Text>
            <View style={styles.row}>
              <Chip label="Avatar" onPress={() => addNode('avatar')} />
              <Chip label="Text" onPress={() => addNode('text')} style={{ marginLeft: 8 }} />
              <Chip label="Rect" onPress={() => addNode('rect')} style={{ marginLeft: 8 }} />
              <Chip label="Button" onPress={() => addNode('button')} style={{ marginLeft: 8 }} />
            </View>

            <View style={{ marginTop: 12 }}>
              <Text style={styles.label}>Rect height: {rectH}</Text>
              <CustomSlider value={rectH} min={40} max={260} onChange={setRectH} />
            </View>

            <View style={{ marginTop: 12 }}>
              <Text style={styles.label}>Corner radius: {radius}</Text>
              <CustomSlider value={radius} min={0} max={24} onChange={setRadius} />
            </View>

            <View style={{ marginTop: 12, gap: 8 }}>
              <Text style={styles.label}>Component name</Text>
              <TextInput value={componentName} onChangeText={setComponentName} />
            </View>

            <View style={{ marginTop: 12 }}>
              <Button onPress={() => setNodes([])}>Clear</Button>
            </View>
          </Card>
        </View>

        <View style={styles.col}>
          <Card>
            <Text style={styles.sectionTitle}>Generated Expo Code</Text>
            <CodeBlock code={code} />
            <View style={{ marginTop: 8, flexDirection: 'row', gap: 8 }}>
              <Button onPress={() => copy(code)}>Copy</Button>
              <Button onPress={() => download(code, `${componentName}.tsx`)}>Download .tsx</Button>
            </View>
          </Card>
        </View>
      </View>
    </ScrollView>
  );

  function addNode(type: NodeType) {
    setNodes((prev) => prev.concat({ type, id: Math.random().toString(36).slice(2) }));
  }
}

function copy(text: string) {
  navigator.clipboard?.writeText(text);
}

function download(code: string, filename: string) {
  const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const styles = StyleSheet.create({
  wrap: { padding: 16, gap: 16 },
  h1: { fontSize: 22, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  columns: { flexDirection: 'row', gap: 16 },
  col: { flex: 1, minWidth: 320, gap: 12 },
  label: { fontSize: 12, color: '#374151', marginBottom: 6 },
});
